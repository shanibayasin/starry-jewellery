import { NextRequest, NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { UserModel } from '@/models/User';

export async function GET(request: NextRequest) {
  const session = await getAuthSession(request);
  let adminExists = false;

  if (isMongoConfigured()) {
    try {
      await connectDB();
      adminExists = (await UserModel.countDocuments({ role: 'admin' })) > 0;
    } catch {
      adminExists = false;
    }
  }

  return NextResponse.json({
    user: session
      ? {
          id: session.userId,
          name: session.name,
          email: session.email,
          role: session.role,
        }
      : null,
    adminExists,
  });
}
