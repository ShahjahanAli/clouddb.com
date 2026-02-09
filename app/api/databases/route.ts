import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Database from '@/models/Database';

export async function GET() {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    await connectDB();
    // Use collection directly to get raw MongoDB documents
    const databases = await Database.collection.find({ userId }).toArray();
    return NextResponse.json(databases);
  } catch (error) {
    console.error('[DATABASES_GET]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const { userId } = await auth();
    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const { name, type, host, port, databaseName, username, password, connectionString } = await req.json();

    console.log('[DATABASE_CREATE] Received payload:', {
      name,
      type,
      host,
      port,
      databaseName,
      username,
      password: password ? '***REDACTED***' : undefined,
      connectionString: connectionString ? '***REDACTED***' : undefined,
    });

    if (!name || !databaseName) {
      return new NextResponse('Missing required fields (Name or DB ID)', { status: 400 });
    }

    await connectDB();

    // Build data object with explicit field assignments - using null for missing values
    const dataToSave: any = {
      userId,
      name,
      type: type || 'mongodb',
      databaseName,
      status: 'online',
      createdAt: new Date(),
    };

    // Explicitly set all optional fields (use null instead of undefined)
    dataToSave.connectionString = connectionString && typeof connectionString === 'string' && connectionString.trim().length > 0 
      ? connectionString.trim() 
      : null;
    
    dataToSave.host = host && typeof host === 'string' && host.trim().length > 0 
      ? host.trim() 
      : null;
    
    dataToSave.port = port !== undefined && port !== null 
      ? Number(port) 
      : null;
    
    dataToSave.username = username && String(username).trim() !== '' 
      ? String(username).trim() 
      : null;
    
    dataToSave.password = password && String(password) !== '' 
      ? String(password) 
      : null;

    console.log('[DATABASE_CREATE] Data to save:', {
      ...dataToSave,
      password: dataToSave.password ? '***REDACTED***' : null,
      passwordLength: dataToSave.password ? dataToSave.password.length : 0,
      connectionString: dataToSave.connectionString ? '***REDACTED***' : null,
    });

    // Use insertOne to directly insert into MongoDB
    const DatabaseModel = Database;
    const result = await DatabaseModel.collection.insertOne(dataToSave);
    
    console.log('[DATABASE_CREATE] MongoDB insertOne result:', {
      insertedId: result.insertedId,
      acknowledged: result.acknowledged,
    });

    // Verify with fresh query from MongoDB
    const verifyDoc = await DatabaseModel.collection.findOne({ _id: result.insertedId });
    console.log('[DATABASE_CREATE] Verification from MongoDB:', {
      _id: verifyDoc?._id,
      username: verifyDoc?.username,
      hasPassword: !!verifyDoc?.password,
      passwordLength: verifyDoc?.password?.length,
    });

    return NextResponse.json(verifyDoc);
  } catch (error) {
    console.error('[DATABASES_POST]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
