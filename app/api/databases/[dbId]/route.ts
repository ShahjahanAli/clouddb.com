import { auth } from '@clerk/nextjs/server';
import { NextResponse } from 'next/server';
import connectDB from '@/lib/db';
import Database from '@/models/Database';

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
    
    // Use MongoDB ObjectId for query
    const { ObjectId } = require('mongodb');
    const database = await Database.collection.findOne({
      _id: new ObjectId(dbId),
      userId,
    });

    if (!database) {
      return new NextResponse('Not Found', { status: 404 });
    }

    return NextResponse.json(database);
  } catch (error) {
    console.error('[DATABASE_GET]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

export async function PATCH(
  req: Request,
  { params }: { params: Promise<{ dbId: string }> }
) {
  try {
    const { userId } = await auth();
    const { dbId } = await params;

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    const body = await req.json();
    const { name, type, host, port, databaseName, username, password, connectionString } = body;

    console.log('[DATABASE_PATCH] Request body:', {
      ...body,
      password: password !== undefined ? '***REDACTED***' : undefined,
      passwordLength: password ? String(password).length : 0,
    });

    await connectDB();

    // Build update object with explicit $set using null for empty values
    const updateData: any = {};

    if (name !== undefined) updateData.name = name;
    if (type !== undefined) updateData.type = type;
    if (databaseName !== undefined) updateData.databaseName = databaseName;
    
    // Explicitly handle all optional fields - use null for empty values
    if (connectionString !== undefined) {
      updateData.connectionString = connectionString && connectionString.trim() !== '' ? connectionString.trim() : null;
    }
    if (host !== undefined) {
      updateData.host = host && host.trim() !== '' ? host.trim() : null;
    }
    if (port !== undefined) {
      updateData.port = port ? Number(port) : null;
    }
    if (username !== undefined) {
      updateData.username = username && String(username).trim() !== '' ? String(username).trim() : null;
    }
    if (password !== undefined) {
      updateData.password = password && String(password) !== '' ? String(password) : null;
      console.log('[DATABASE_PATCH] Setting password, length:', updateData.password?.length || 0);
    }

    console.log('[DATABASE_PATCH] Update data:', {
      ...updateData,
      password: updateData.password ? '***REDACTED***' : null,
    });

    // Use updateOne directly on MongoDB collection
    const { ObjectId } = require('mongodb');
    const result = await Database.collection.updateOne(
      { _id: new ObjectId(dbId), userId },
      { $set: updateData }
    );

    console.log('[DATABASE_PATCH] MongoDB updateOne result:', {
      matchedCount: result.matchedCount,
      modifiedCount: result.modifiedCount,
    });

    if (result.matchedCount === 0) {
      return new NextResponse('Not Found', { status: 404 });
    }

    // Verify with fresh query
    const verifyDoc = await Database.collection.findOne({ _id: new ObjectId(dbId) });
    console.log('[DATABASE_PATCH] Verification from MongoDB:', {
      _id: verifyDoc?._id,
      username: verifyDoc?.username,
      hasPassword: !!verifyDoc?.password,
      passwordLength: verifyDoc?.password?.length,
    });

    return NextResponse.json(verifyDoc);
  } catch (error) {
    console.error('[DATABASE_PATCH]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ dbId: string }> }
) {
  try {
    const { userId } = await auth();
    const { dbId } = await params;

    if (!userId) {
      return new NextResponse('Unauthorized', { status: 401 });
    }

    if (!dbId) {
      return new NextResponse('Database ID is required', { status: 400 });
    }

    await connectDB();
    
    const { ObjectId } = require('mongodb');
    const database = await Database.collection.findOneAndDelete({
      _id: new ObjectId(dbId),
      userId,
    });

    return NextResponse.json(database);
  } catch (error) {
    console.error('[DATABASE_DELETE]', error);
    return new NextResponse('Internal Error', { status: 500 });
  }
}
