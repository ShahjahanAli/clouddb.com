import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Database from '@/models/Database';
import { MongoClient } from 'mongodb';
import { Client as PGClient } from 'pg';
import mysql from 'mysql2/promise';

export async function GET(
  req: Request,
  { params }: { params: Promise<{ dbId: string; tableName: string }> }
) {
  try {
    const { userId } = await auth();
    const { dbId, tableName } = await params;

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    await connectDB();
    const { ObjectId } = require('mongodb');
    const dbDoc = await Database.collection.findOne({ 
      _id: new ObjectId(dbId), 
      userId 
    });

    if (!dbDoc) {
      return new NextResponse('Database not found', { status: 404 });
    }

    const dbConfig = dbDoc;
    let schema: any = {};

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
          
          // Get sample document to infer schema
          const sampleDoc = await db.collection(tableName).findOne();
          
          if (sampleDoc) {
            schema.fields = Object.keys(sampleDoc).map(key => ({
              name: key,
              type: typeof sampleDoc[key],
              nullable: true,
            }));
          } else {
            schema.fields = [];
          }
          
          // Get collection stats
          const count = await db.collection(tableName).countDocuments();
          schema.stats = {
            count,
            size: 0,
            avgObjSize: 0,
          };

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
          
          // Get table schema
          const result = await client.query(`
            SELECT 
              column_name, 
              data_type, 
              is_nullable,
              column_default,
              character_maximum_length
            FROM information_schema.columns 
            WHERE table_name = $1 AND table_schema = 'public'
            ORDER BY ordinal_position
          `, [tableName]);
          
          schema.fields = result.rows.map((row: any) => ({
            name: row.column_name,
            type: row.data_type,
            nullable: row.is_nullable === 'YES',
            default: row.column_default,
            maxLength: row.character_maximum_length,
          }));
          
          // Get row count
          const countResult = await client.query(`SELECT COUNT(*) as count FROM ${tableName}`);
          schema.stats = {
            count: parseInt(countResult.rows[0].count),
          };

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
          
          // Get table schema
          const [columns] = await connection.query(`
            SELECT 
              COLUMN_NAME, 
              DATA_TYPE, 
              IS_NULLABLE,
              COLUMN_DEFAULT,
              CHARACTER_MAXIMUM_LENGTH,
              COLUMN_KEY
            FROM INFORMATION_SCHEMA.COLUMNS 
            WHERE TABLE_SCHEMA = ? AND TABLE_NAME = ?
            ORDER BY ORDINAL_POSITION
          `, [dbConfig.databaseName, tableName]);
          
          schema.fields = (columns as any[]).map((col: any) => ({
            name: col.COLUMN_NAME,
            type: col.DATA_TYPE,
            nullable: col.IS_NULLABLE === 'YES',
            default: col.COLUMN_DEFAULT,
            maxLength: col.CHARACTER_MAXIMUM_LENGTH,
            isPrimaryKey: col.COLUMN_KEY === 'PRI',
          }));
          
          // Get row count
          const [countResult] = await connection.query(`SELECT COUNT(*) as count FROM ${tableName}`);
          schema.stats = {
            count: (countResult as any[])[0].count,
          };

          await connection.end();
          break;
        }

        case 'redis':
          return NextResponse.json({
            error: 'Redis does not support table schemas',
            message: 'Redis is a key-value store without traditional table structures',
          }, { status: 400 });

        default:
          return NextResponse.json({ error: 'Unsupported database type' }, { status: 400 });
      }

      return NextResponse.json({
        tableName,
        databaseType: dbConfig.type,
        schema,
      });

    } catch (connectionError: any) {
      console.error('[TABLE_SCHEMA] Connection error:', connectionError);
      return NextResponse.json({
        error: 'Failed to fetch table schema',
        message: connectionError.message,
      }, { status: 500 });
    }

  } catch (error) {
    console.error('[TABLE_SCHEMA]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
