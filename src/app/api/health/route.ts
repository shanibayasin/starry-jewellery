import { NextResponse } from 'next/server';
import { isCloudinaryConfigured } from '@/lib/cloudinary';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { UserModel } from '@/models/User';

export async function GET() {
  const mongoConfigured = isMongoConfigured();
  const cloudinaryConfigured = isCloudinaryConfigured();
  let dbConnected = false;
  let adminExists = false;

  if (mongoConfigured) {
    try {
      await connectDB();
      dbConnected = true;
      adminExists = (await UserModel.countDocuments({ role: 'admin' })) > 0;
    } catch {
      dbConnected = false;
    }
  }

  return NextResponse.json({
    ok: true,
    mongoConfigured,
    dbConnected,
    cloudinaryConfigured,
    adminExists,
  });
}
