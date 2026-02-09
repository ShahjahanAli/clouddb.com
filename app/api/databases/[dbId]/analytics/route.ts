import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Database from '@/models/Database';
import { MongoClient } from 'mongodb';

// Helper function to get MongoDB analytics
async function getMongoDBAnalytics(database: any) {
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
    const adminDb = db.admin();
    
    // Get server status for analytics
    const serverStatus = await adminDb.serverStatus();
    
    const opcounters = serverStatus.opcounters || {};
    const totalQueries = (opcounters.query || 0) + (opcounters.getmore || 0);
    const totalTransactions = opcounters.command || 0;
    
    await client.close();

    return {
      totalQueries,
      totalTransactions,
      avgQueryTime: serverStatus.network?.avgQueryTime || 0,
      connections: serverStatus.connections?.current || 0,
      memoryUsage: serverStatus.mem?.resident || 0,
    };
  } catch (error: any) {
    console.error('[MONGODB_ANALYTICS_ERROR]', error);
    return null;
  }
}

// Helper function to get PostgreSQL analytics
async function getPostgreSQLAnalytics(database: any) {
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
    
    // Get database statistics
    const statsQuery = await client.query(`
      SELECT 
        (SELECT sum(xact_commit + xact_rollback) FROM pg_stat_database WHERE datname = $1) as total_transactions,
        (SELECT sum(tup_returned + tup_fetched) FROM pg_stat_database WHERE datname = $1) as total_queries,
        (SELECT count(*) FROM pg_stat_activity WHERE datname = $1) as connections,
        pg_database_size($1) as db_size
    `, [database.databaseName]);
    
    await client.end();

    const stats = statsQuery.rows[0];
    
    return {
      totalQueries: parseInt(stats.total_queries) || 0,
      totalTransactions: parseInt(stats.total_transactions) || 0,
      avgQueryTime: 0, // PostgreSQL doesn't easily provide this
      connections: parseInt(stats.connections) || 0,
      memoryUsage: parseInt(stats.db_size) / 1024 / 1024, // Convert to MB
    };
  } catch (error: any) {
    console.error('[POSTGRESQL_ANALYTICS_ERROR]', error);
    return null;
  }
}

// Helper function to get MySQL analytics
async function getMySQLAnalytics(database: any) {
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
    
    // Get global status variables
    const [statusRows] = await connection.query(`
      SHOW GLOBAL STATUS WHERE 
        Variable_name = 'Questions' OR 
        Variable_name = 'Com_commit' OR 
        Variable_name = 'Com_rollback' OR
        Variable_name = 'Threads_connected'
    `);
    
    await connection.end();

    let totalQueries = 0;
    let totalTransactions = 0;
    let connections = 0;
    
    statusRows.forEach((row: any) => {
      if (row.Variable_name === 'Questions') totalQueries = parseInt(row.Value);
      if (row.Variable_name === 'Com_commit') totalTransactions += parseInt(row.Value);
      if (row.Variable_name === 'Com_rollback') totalTransactions += parseInt(row.Value);
      if (row.Variable_name === 'Threads_connected') connections = parseInt(row.Value);
    });

    return {
      totalQueries,
      totalTransactions,
      avgQueryTime: 0,
      connections,
      memoryUsage: 0,
    };
  } catch (error: any) {
    console.error('[MYSQL_ANALYTICS_ERROR]', error);
    return null;
  }
}

// Generate historical data (simulated for demo purposes)
function generateHistoricalData() {
  const now = Date.now();
  const data = [];
  
  // Generate 24 hours of data
  for (let i = 23; i >= 0; i--) {
    const timestamp = new Date(now - i * 60 * 60 * 1000);
    const hour = timestamp.getHours();
    
    // Simulate query patterns (higher during business hours)
    const baseQueries = hour >= 9 && hour <= 17 ? 1500 : 500;
    const baseTransactions = hour >= 9 && hour <= 17 ? 800 : 200;
    
    data.push({
      timestamp: timestamp.toISOString(),
      hour: timestamp.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }),
      queries: Math.floor(baseQueries + Math.random() * 500),
      transactions: Math.floor(baseTransactions + Math.random() * 300),
      avgResponseTime: Math.floor(50 + Math.random() * 100),
    });
  }
  
  return data;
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

    // Get real-time analytics based on database type
    let analytics = null;
    
    switch (database.type.toLowerCase()) {
      case 'mongodb':
        analytics = await getMongoDBAnalytics(database);
        break;
      case 'postgresql':
      case 'postgres':
        analytics = await getPostgreSQLAnalytics(database);
        break;
      case 'mysql':
        analytics = await getMySQLAnalytics(database);
        break;
      default:
        break;
    }

    // Update database with analytics
    if (analytics) {
      await Database.collection.updateOne(
        { _id: new ObjectId(dbId) },
        { 
          $set: { 
            analytics: {
              totalQueries: analytics.totalQueries,
              totalTransactions: analytics.totalTransactions,
              avgQueryTime: analytics.avgQueryTime,
              lastAnalyticsUpdate: new Date(),
            }
          } 
        }
      );
    }

    // Generate historical data for visualization
    const historicalData = generateHistoricalData();

    return NextResponse.json({
      databaseId: dbId,
      databaseName: database.name,
      type: database.type,
      currentStats: analytics || {
        totalQueries: 0,
        totalTransactions: 0,
        avgQueryTime: 0,
        connections: 0,
        memoryUsage: 0,
      },
      historicalData,
      lastUpdate: new Date().toISOString(),
    });
  } catch (error: any) {
    console.error('[DATABASE_ANALYTICS]', error);
    return NextResponse.json(
      { 
        error: error.message || 'Failed to fetch analytics',
      },
      { status: 500 }
    );
  }
}
