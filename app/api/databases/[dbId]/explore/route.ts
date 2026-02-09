import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Database from '@/models/Database';
import { MongoClient } from 'mongodb';
import { Client as PGClient } from 'pg';
import mysql from 'mysql2/promise';
import Redis from 'ioredis';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ dbId: string }> }
) {
  try {
    const { userId } = await auth();
    const { dbId } = await params;

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    await connectDB();
    
    // Use MongoDB collection directly to ensure we get all fields including password
    const { ObjectId } = require('mongodb');
    const dbDoc = await Database.collection.findOne({ 
      _id: new ObjectId(dbId), 
      userId 
    });

    if (!dbDoc) {
      return new NextResponse('Database not found', { status: 404 });
    }

    const dbConfig = dbDoc;
    
    // Debug logging
    console.log('[DATABASE_EXPLORE] Config retrieved:', {
      type: dbConfig.type,
      hasConnectionString: !!dbConfig.connectionString,
      connectionStringLength: dbConfig.connectionString?.length || 0,
      hasHost: !!dbConfig.host,
      hasUsername: !!dbConfig.username,
      hasPassword: !!dbConfig.password,
      hasDatabaseName: !!dbConfig.databaseName,
    });
    
    let tables: string[] = [];

    try {
      switch (dbConfig.type) {
        case 'mongodb':
          let mongoUri: string;
          
          // Prioritize connectionString if it exists and is not empty
          if (dbConfig.connectionString && String(dbConfig.connectionString).trim().length > 0) {
            mongoUri = String(dbConfig.connectionString).trim();
            console.log('[MONGODB] Using provided connectionString');
          } else if (dbConfig.host && dbConfig.port) {
            // Build URI from separate parameters
            const user = dbConfig.username ? encodeURIComponent(String(dbConfig.username)) : '';
            const pass = dbConfig.password ? encodeURIComponent(String(dbConfig.password)) : '';
            
            let authPart = '';
            if (user && pass) {
              authPart = `${user}:${pass}@`;
            } else if (user) {
              authPart = `${user}@`;
            }
            
            mongoUri = `mongodb://${authPart}${String(dbConfig.host)}:${Number(dbConfig.port)}/${String(dbConfig.databaseName || 'admin')}`;
            console.log('[MONGODB] Built URI from parameters');
          } else {
            throw new Error('MongoDB configuration incomplete: provide either connectionString or host+port');
          }
          
          const client = new MongoClient(mongoUri, {
            serverSelectionTimeoutMS: 5000,
            connectTimeoutMS: 5000,
          });
          try {
            await client.connect();
            const db = client.db(String(dbConfig.databaseName || 'test'));
            const collections = await db.listCollections().toArray();
            tables = collections.map(c => c.name);
          } finally {
            await client.close();
          }
          break;

        case 'postgresql':
          const pgOptions: any = {
            ssl: { rejectUnauthorized: false },
            connectionTimeoutMillis: 5000,
          };

          if (dbConfig.connectionString && String(dbConfig.connectionString).trim() !== "") {
            pgOptions.connectionString = String(dbConfig.connectionString);
          } else {
            pgOptions.host = String(dbConfig.host || 'localhost');
            pgOptions.port = Number(dbConfig.port || 5432);
            pgOptions.user = String(dbConfig.username || '');
            pgOptions.password = String(dbConfig.password || '');
            pgOptions.database = String(dbConfig.databaseName || 'postgres');
          }

          const pgClient = new PGClient(pgOptions);
          try {
            await pgClient.connect();
            const res = await pgClient.query("SELECT table_name FROM information_schema.tables WHERE table_schema = 'public'");
            tables = res.rows.map((r: any) => r.table_name);
          } finally {
            await pgClient.end();
          }
          break;

        case 'mysql':
          let mysqlOptions: any;
          if (dbConfig.connectionString && String(dbConfig.connectionString).trim() !== "") {
            mysqlOptions = String(dbConfig.connectionString);
          } else {
            mysqlOptions = {
              host: String(dbConfig.host || 'localhost'),
              port: Number(dbConfig.port || 3306),
              user: String(dbConfig.username || 'root'),
              password: String(dbConfig.password || ''),
              database: String(dbConfig.databaseName || ''),
              connectTimeout: 5000,
            };
          }
          const mysqlConn = await mysql.createConnection(mysqlOptions);
          try {
            const [rows]: any = await mysqlConn.query('SHOW TABLES');
            tables = rows.map((r: any) => Object.values(r)[0]);
          } finally {
            await mysqlConn.end();
          }
          break;

        case 'redis':
          let redisUri = dbConfig.connectionString;
          if (!redisUri) {
            const auth = dbConfig.username ? `${encodeURIComponent(String(dbConfig.username))}:${encodeURIComponent(String(dbConfig.password || ''))}@` : (dbConfig.password ? `:${encodeURIComponent(String(dbConfig.password))}@` : '');
            redisUri = `redis://${auth}${dbConfig.host}:${dbConfig.port}`;
          }
          const redis = new Redis(redisUri, {
            connectTimeout: 5000,
          });
          try {
            tables = ['Keyspace'];
          } finally {
            redis.disconnect();
          }
          break;

        default:
          return new NextResponse('Database type not supported for exploration', { status: 400 });
      }
    } catch (connError: any) {
      console.error(`[${dbConfig.type.toUpperCase()}_CONNECTION_ERROR]`, connError);
      return new NextResponse(`Connection Failed: ${connError.message}`, { status: 500 });
    }

    return NextResponse.json(tables);
  } catch (error: any) {
    console.error('[DATABASE_EXPLORE]', error);
    return new NextResponse(error.message || 'Internal Error', { status: 500 });
  }
}
