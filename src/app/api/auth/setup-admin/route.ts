import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import {
  getSessionCookieOptions,
  hashPassword,
  signSessionToken,
  verifySameOriginRequest,
} from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { registerSchema } from '@/lib/validators';
import { UserModel } from '@/models/User';
import { seedCatalogToMongo } from '@/services/seedService';

export async function GET() {
  if (!isMongoConfigured()) {
    return NextResponse.json({ mongoConfigured: false, adminExists: false });
  }
  try {
    await connectDB();
    const adminExists = (await UserModel.countDocuments({ role: 'admin' })) > 0;
    return NextResponse.json({ mongoConfigured: true, adminExists });
  } catch (err) {
    return handleApiError(err);
  }
}

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    await connectDB();

    const adminCount = await UserModel.countDocuments({ role: 'admin' });
    if (adminCount > 0) {
      return NextResponse.json(
        { error: 'An administrator account already exists. Please sign in.' },
        { status: 409 }
      );
    }

    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid administrator account details.' },
        { status: 400 }
      );
    }

    const existingEmail = await UserModel.findOne({ email: parsed.data.email }).lean();
    if (existingEmail) {
      return NextResponse.json(
        { error: 'This email is already registered as a customer account.' },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const adminUser = await UserModel.create({
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      role: 'admin',
      city: parsed.data.city || 'Lahore',
      phone: parsed.data.phone || '',
      isActive: true,
    });

    // Seed initial catalog automatically on first-run admin setup
    await seedCatalogToMongo();

    const token = await signSessionToken({
      userId: String(adminUser._id),
      email: adminUser.email,
      name: adminUser.name,
      role: 'admin',
      authVersion: adminUser.authVersion ?? 0,
    });

    const response = NextResponse.json(
      {
        user: {
          id: String(adminUser._id),
          name: adminUser.name,
          email: adminUser.email,
          role: 'admin',
        },
      },
      { status: 201 }
    );
    const cookieOpts = getSessionCookieOptions(request);
    response.cookies.set(cookieOpts.name, token, cookieOpts);
    return response;
  } catch (err) {
    return handleApiError(err, 'Failed to set up administrator account.');
  }
}
