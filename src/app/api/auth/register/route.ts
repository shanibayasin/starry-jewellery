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

export async function POST(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const body = await request.json();
    const parsed = registerSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid registration details.' },
        { status: 400 }
      );
    }

    await connectDB();

    const existing = await UserModel.findOne({ email: parsed.data.email }).lean();
    if (existing) {
      return NextResponse.json(
        { error: 'An account with this email already exists.' },
        { status: 409 }
      );
    }

    const passwordHash = await hashPassword(parsed.data.password);
    const user = await UserModel.create({
      name: parsed.data.name,
      email: parsed.data.email,
      passwordHash,
      role: 'customer',
      city: parsed.data.city || 'Lahore',
      phone: parsed.data.phone || '',
      isActive: true,
    });

    const sessionPayload = {
      userId: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
      authVersion: user.authVersion ?? 0,
    };

    const token = await signSessionToken(sessionPayload);
    const response = NextResponse.json(
      {
        user: {
          id: String(user._id),
          name: user.name,
          email: user.email,
          role: user.role,
          city: user.city,
        },
      },
      { status: 201 }
    );

    const cookieOpts = getSessionCookieOptions(request);
    response.cookies.set(cookieOpts.name, token, cookieOpts);
    return response;
  } catch (err) {
    return handleApiError(err, 'Registration failed.');
  }
}
