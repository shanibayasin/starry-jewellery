import { NextResponse } from 'next/server';
import type { NextRequest } from 'next/server';
import { requireAdmin } from '@/lib/auth';
import { isCloudinaryConfigured } from '@/lib/cloudinary';
import { connectDB, isMongoConfigured } from '@/lib/db';

export async function GET(request: NextRequest) {
  const auth = await requireAdmin(request);
  if ('response' in auth) {
    return NextResponse.json({ status: 'ok' });
  }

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
    status: 'ok',
    mongoConfigured,
    dbConnected,
    cloudinaryConfigured,
  });
}
