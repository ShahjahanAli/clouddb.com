import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Database from '@/models/Database';
import { MongoClient, ObjectId } from 'mongodb';
import { Client as PGClient } from 'pg';
import mysql from 'mysql2/promise';

// POST - Insert new row
export async function POST(
  req: Request,
  { params }: { params: Promise<{ dbId: string; tableName: string }> }
) {
  try {
    const { userId } = await auth();
    const { dbId, tableName } = await params;
    const rowData = await req.json();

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
    let result: any = {};

    try {
      switch (dbConfig.type) {
        case 'mongodb': {
          let mongoUri: string;
          
          if (dbConfig.connectionString) {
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
          
          const insertResult = await db.collection(tableName).insertOne(rowData);
          result = {
            insertedId: insertResult.insertedId,
            success: true,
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
          
          const columns = Object.keys(rowData);
          const values = Object.values(rowData);
          const placeholders = values.map((_, i) => `$${i + 1}`).join(', ');
          
          const query = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES (${placeholders}) RETURNING *`;
          const insertResult = await client.query(query, values);
          result = {
            row: insertResult.rows[0],
            success: true,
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
          
          const columns = Object.keys(rowData);
          const values = Object.values(rowData);
          const placeholders = values.map(() => '?').join(', ');
          
          const query = `INSERT INTO ${tableName} (${columns.join(', ')}) VALUES (${placeholders})`;
          const [insertResult] = await connection.query(query, values);
          result = {
            insertId: (insertResult as any).insertId,
            success: true,
          };

          await connection.end();
          break;
        }

        default:
          return NextResponse.json({ error: 'Unsupported database type' }, { status: 400 });
      }

      return NextResponse.json(result);

    } catch (connectionError: any) {
      console.error('[ROW_INSERT] Connection error:', connectionError);
      return NextResponse.json({
        error: 'Failed to insert row',
        message: connectionError.message,
      }, { status: 500 });
    }

  } catch (error) {
    console.error('[ROW_INSERT]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// PATCH - Update existing row
export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ dbId: string; tableName: string }> }
) {
  try {
    const { userId } = await auth();
    const { dbId, tableName } = await params;
    const { where, data } = await req.json();

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    if (!where || !data) {
      return new NextResponse('Missing where clause or data', { status: 400 });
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
    let result: any = {};

    try {
      switch (dbConfig.type) {
        case 'mongodb': {
          let mongoUri: string;
          
          if (dbConfig.connectionString) {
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
          
          // Convert _id string to ObjectId if present in where clause
          if (where._id && typeof where._id === 'string') {
            where._id = new ObjectId(where._id);
          }
          
          const updateResult = await db.collection(tableName).updateOne(where, { $set: data });
          result = {
            matchedCount: updateResult.matchedCount,
            modifiedCount: updateResult.modifiedCount,
            success: updateResult.modifiedCount > 0,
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
          
          const setClause = Object.keys(data).map((key, i) => `${key} = $${i + 1}`).join(', ');
          const whereClause = Object.keys(where).map((key, i) => `${key} = $${i + 1 + Object.keys(data).length}`).join(' AND ');
          
          const query = `UPDATE ${tableName} SET ${setClause} WHERE ${whereClause} RETURNING *`;
          const updateResult = await client.query(query, [...Object.values(data), ...Object.values(where)]);
          result = {
            rowCount: updateResult.rowCount,
            rows: updateResult.rows,
            success: (updateResult.rowCount || 0) > 0,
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
          
          const setClause = Object.keys(data).map(key => `${key} = ?`).join(', ');
          const whereClause = Object.keys(where).map(key => `${key} = ?`).join(' AND ');
          
          const query = `UPDATE ${tableName} SET ${setClause} WHERE ${whereClause}`;
          const [updateResult] = await connection.query(query, [...Object.values(data), ...Object.values(where)]);
          result = {
            affectedRows: (updateResult as any).affectedRows,
            success: (updateResult as any).affectedRows > 0,
          };

          await connection.end();
          break;
        }

        default:
          return NextResponse.json({ error: 'Unsupported database type' }, { status: 400 });
      }

      return NextResponse.json(result);

    } catch (connectionError: any) {
      console.error('[ROW_UPDATE] Connection error:', connectionError);
      return NextResponse.json({
        error: 'Failed to update row',
        message: connectionError.message,
      }, { status: 500 });
    }

  } catch (error) {
    console.error('[ROW_UPDATE]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

// DELETE - Delete row
export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ dbId: string; tableName: string }> }
) {
  try {
    const { userId } = await auth();
    const { dbId, tableName } = await params;
    const { where } = await req.json();

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    if (!where) {
      return new NextResponse('Missing where clause', { status: 400 });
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
    let result: any = {};

    try {
      switch (dbConfig.type) {
        case 'mongodb': {
          let mongoUri: string;
          
          if (dbConfig.connectionString) {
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
          
          // Convert _id string to ObjectId if present
          if (where._id && typeof where._id === 'string') {
            where._id = new ObjectId(where._id);
          }
          
          const deleteResult = await db.collection(tableName).deleteOne(where);
          result = {
            deletedCount: deleteResult.deletedCount,
            success: deleteResult.deletedCount > 0,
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
          
          const whereClause = Object.keys(where).map((key, i) => `${key} = $${i + 1}`).join(' AND ');
          const query = `DELETE FROM ${tableName} WHERE ${whereClause}`;
          const deleteResult = await client.query(query, Object.values(where));
          result = {
            rowCount: deleteResult.rowCount,
            success: (deleteResult.rowCount || 0) > 0,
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
          
          const whereClause = Object.keys(where).map(key => `${key} = ?`).join(' AND ');
          const query = `DELETE FROM ${tableName} WHERE ${whereClause}`;
          const [deleteResult] = await connection.query(query, Object.values(where));
          result = {
            affectedRows: (deleteResult as any).affectedRows,
            success: (deleteResult as any).affectedRows > 0,
          };

          await connection.end();
          break;
        }

        default:
          return NextResponse.json({ error: 'Unsupported database type' }, { status: 400 });
      }

      return NextResponse.json(result);

    } catch (connectionError: any) {
      console.error('[ROW_DELETE] Connection error:', connectionError);
      return NextResponse.json({
        error: 'Failed to delete row',
        message: connectionError.message,
      }, { status: 500 });
    }

  } catch (error) {
    console.error('[ROW_DELETE]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
