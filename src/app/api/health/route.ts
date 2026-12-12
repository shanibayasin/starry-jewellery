import { NextResponse } from 'next/server';
import { isCloudinaryConfigured } from '@/lib/cloudinary';
import { connectDB, isMongoConfigured } from '@/lib/db';

export async function GET() {
  const mongoConfigured = isMongoConfigured();
  const cloudinaryConfigured = isCloudinaryConfigured();
  let dbConnected = false;

  if (mongoConfigured) {
    try {
      await connectDB();
      dbConnected = true;
    } catch {
      dbConnected = false;
    }
  }

  return NextResponse.json({
    ok: true,
    mongoConfigured,
    dbConnected,
    cloudinaryConfigured,
  });
}
