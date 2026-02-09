import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Database from '@/models/Database';
import { MongoClient, ObjectId } from 'mongodb';
import { Client as PGClient } from 'pg';
import mysql from 'mysql2/promise';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ dbId: string; tableName: string }> }
) {
  try {
    const { userId } = await auth();
    const { dbId, tableName } = await params;
    
    // Get pagination params from query string
    const { searchParams } = new URL(req.url);
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '50');
    const offset = (page - 1) * limit;

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    await connectDB();
    const MongoObjectId = require('mongodb').ObjectId;
    const dbDoc = await Database.collection.findOne({ 
      _id: new MongoObjectId(dbId), 
      userId 
    });

    if (!dbDoc) {
      return new NextResponse('Database not found', { status: 404 });
    }

    const dbConfig = dbDoc;
    let data: any[] = [];
    let totalCount = 0;

    try {
      switch (dbConfig.type) {
        case 'mongodb': {
          let mongoUri: string;
          
          if (dbConfig.connectionString && String(dbConfig.connectionString).trim().length > 0) {
            mongoUri = String(dbConfig.connectionString);
          } else {
            const user = String(dbConfig.username || '');
            const pass = String(dbConfig.password || '');
            const credentials = user && pass ? `${encodeURIComponent(user)}:${encodeURIComponent(pass)}@` : '';
            mongoUri = `mongodb://${credentials}${dbConfig.host}:${dbConfig.port || 27017}/${dbConfig.databaseName}`;
          }

          const client = new MongoClient(mongoUri);
          await client.connect();
          const db = client.db(dbConfig.databaseName);
          
          // Get total count
          totalCount = await db.collection(tableName).countDocuments();
          
          // Get paginated data
          data = await db.collection(tableName)
            .find()
            .skip(offset)
            .limit(limit)
            .toArray();

          await client.close();
          break;
        }

        case 'postgresql': {
          let pgConfig: any;
          
          if (dbConfig.connectionString) {
            pgConfig = { connectionString: dbConfig.connectionString };
          } else {
            pgConfig = {
              host: dbConfig.host,
              port: dbConfig.port || 5432,
              database: dbConfig.databaseName,
              user: String(dbConfig.username || ''),
              password: String(dbConfig.password || ''),
            };
          }

          const client = new PGClient(pgConfig);
          await client.connect();
          
          // Get total count
          const countResult = await client.query(`SELECT COUNT(*) as count FROM ${tableName}`);
          totalCount = parseInt(countResult.rows[0].count);
          
          // Get paginated data
          const result = await client.query(
            `SELECT * FROM ${tableName} LIMIT $1 OFFSET $2`,
            [limit, offset]
          );
          data = result.rows;

          await client.end();
          break;
        }

        case 'mysql': {
          let mysqlConfig: any;
          
          if (dbConfig.connectionString) {
            mysqlConfig = { uri: dbConfig.connectionString };
          } else {
            mysqlConfig = {
              host: dbConfig.host,
              port: dbConfig.port || 3306,
              database: dbConfig.databaseName,
              user: String(dbConfig.username || ''),
              password: String(dbConfig.password || ''),
            };
          }

          const connection = await mysql.createConnection(mysqlConfig);
          
          // Get total count
          const [countResult] = await connection.query(`SELECT COUNT(*) as count FROM ${tableName}`);
          totalCount = (countResult as any[])[0].count;
          
          // Get paginated data
          const [rows] = await connection.query(
            `SELECT * FROM ${tableName} LIMIT ? OFFSET ?`,
            [limit, offset]
          );
          data = rows as any[];

          await connection.end();
          break;
        }

        case 'redis':
          return NextResponse.json({
            error: 'Redis does not support table data retrieval',
            message: 'Use Redis-specific commands for key-value operations',
          }, { status: 400 });

        default:
          return NextResponse.json({ error: 'Unsupported database type' }, { status: 400 });
      }

      return NextResponse.json({
        data,
        pagination: {
          page,
          limit,
          total: totalCount,
          totalPages: Math.ceil(totalCount / limit),
        },
      });

    } catch (connectionError: any) {
      console.error('[TABLE_DATA] Connection error:', connectionError);
      return NextResponse.json({
        error: 'Failed to fetch table data',
        message: connectionError.message,
      }, { status: 500 });
    }

  } catch (error) {
    console.error('[TABLE_DATA]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
