import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Database from '@/models/Database';
import { MongoClient } from 'mongodb';

// Health check function for MongoDB
async function checkMongoDBHealth(database: any) {
  const startTime = Date.now();
  
  try {
    let uri = '';
    
    if (database.connectionString) {
      uri = database.connectionString;
    } else if (database.host && database.port) {
      const authPart = database.username && database.password 
        ? `${database.username}:${database.password}@` 
        : '';
      uri = `mongodb://${authPart}${database.host}:${database.port}/${database.databaseName}`;
    } else {
      throw new Error('Invalid database configuration');
    }

    const client = new MongoClient(uri, {
      serverSelectionTimeoutMS: 5000,
      connectTimeoutMS: 5000,
    });

    await client.connect();
    const db = client.db(database.databaseName);
    
    // Run ping command
    const adminDb = db.admin();
    await adminDb.ping();
    
    // Get server status
    const serverStatus = await adminDb.serverStatus();
    
    const responseTime = Date.now() - startTime;
    
    await client.close();

    return {
      isHealthy: true,
      responseTime,
      uptime: serverStatus.uptime,
      connections: serverStatus.connections?.current || 0,
      memoryUsage: serverStatus.mem?.resident || 0,
      lastError: null,
    };
  } catch (error: any) {
    return {
      isHealthy: false,
      responseTime: Date.now() - startTime,
      lastError: error.message || 'Connection failed',
      uptime: null,
      connections: null,
      memoryUsage: null,
    };
  }
}

// Health check function for PostgreSQL
async function checkPostgreSQLHealth(database: any) {
  const startTime = Date.now();
  
  try {
    const { Client } = require('pg');
    
    const config: any = {
      host: database.host,
      port: database.port || 5432,
      database: database.databaseName,
      user: database.username,
      password: database.password,
      connectionTimeoutMillis: 5000,
    };

    const client = new Client(config);
    await client.connect();
    
    // Simple query to test connection
    const result = await client.query('SELECT 1');
    
    // Get database stats
    const statsQuery = await client.query(`
      SELECT 
        (SELECT count(*) FROM pg_stat_activity WHERE datname = $1) as connections,
        pg_database_size($1) as db_size
    `, [database.databaseName]);
    
    const responseTime = Date.now() - startTime;
    
    await client.end();

    return {
      isHealthy: true,
      responseTime,
      connections: parseInt(statsQuery.rows[0].connections) || 0,
      memoryUsage: parseInt(statsQuery.rows[0].db_size) / 1024 / 1024, // Convert to MB
      lastError: null,
      uptime: null,
    };
  } catch (error: any) {
    return {
      isHealthy: false,
      responseTime: Date.now() - startTime,
      lastError: error.message || 'Connection failed',
      uptime: null,
      connections: null,
      memoryUsage: null,
    };
  }
}

// Health check function for MySQL
async function checkMySQLHealth(database: any) {
  const startTime = Date.now();
  
  try {
    const mysql = require('mysql2/promise');
    
    const connection = await mysql.createConnection({
      host: database.host,
      port: database.port || 3306,
      user: database.username,
      password: database.password,
      database: database.databaseName,
      connectTimeout: 5000,
    });
    
    // Test query
    await connection.query('SELECT 1');
    
    // Get status
    const [statusRows] = await connection.query('SHOW STATUS WHERE Variable_name = "Threads_connected" OR Variable_name = "Uptime"');
    
    const responseTime = Date.now() - startTime;
    
    let uptime = null;
    let connections = null;
    
    statusRows.forEach((row: any) => {
      if (row.Variable_name === 'Uptime') uptime = parseInt(row.Value);
      if (row.Variable_name === 'Threads_connected') connections = parseInt(row.Value);
    });
    
    await connection.end();

    return {
      isHealthy: true,
      responseTime,
      uptime,
      connections,
      memoryUsage: null,
      lastError: null,
    };
  } catch (error: any) {
    return {
      isHealthy: false,
      responseTime: Date.now() - startTime,
      lastError: error.message || 'Connection failed',
      uptime: null,
      connections: null,
      memoryUsage: null,
    };
  }
}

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
    
    const { ObjectId } = require('mongodb');
    const database = await Database.collection.findOne({
      _id: new ObjectId(dbId),
      userId,
    });

    if (!database) {
      return new NextResponse('Not Found', { status: 404 });
    }

    // Perform health check based on database type
    let healthStatus;
    
    switch (database.type.toLowerCase()) {
      case 'mongodb':
        healthStatus = await checkMongoDBHealth(database);
        break;
      case 'postgresql':
      case 'postgres':
        healthStatus = await checkPostgreSQLHealth(database);
        break;
      case 'mysql':
        healthStatus = await checkMySQLHealth(database);
        break;
      default:
        healthStatus = {
          isHealthy: false,
          responseTime: 0,
          lastError: 'Unsupported database type',
          uptime: null,
          connections: null,
          memoryUsage: null,
        };
    }

    // Update database with health status
    await Database.collection.updateOne(
      { _id: new ObjectId(dbId) },
      { 
        $set: { 
          healthStatus,
          lastHealthCheck: new Date(),
          status: healthStatus.isHealthy ? 'online' : 'offline',
        } 
      }
    );

    return NextResponse.json({
      databaseId: dbId,
      databaseName: database.name,
      type: database.type,
      ...healthStatus,
      lastHealthCheck: new Date(),
    });
  } catch (error: any) {
    console.error('[DATABASE_HEALTH_CHECK]', error);
    return NextResponse.json(
      { 
        isHealthy: false, 
        lastError: error.message || 'Health check failed',
        responseTime: 0,
      },
      { status: 500 }
    );
  }
}
