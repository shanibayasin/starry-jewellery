import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import {
  getSessionCookieOptions,
  signSessionToken,
  verifyPassword,
  verifySameOriginRequest,
} from '@/lib/auth';
import { connectDB, DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { loginSchema } from '@/lib/validators';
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
    const parsed = loginSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid login credentials.' },
        { status: 400 }
      );
    }

    await connectDB();

    const user = await UserModel.findOne({ email: parsed.data.email })
      .select('+passwordHash')
      .lean();

    if (!user || !user.passwordHash) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    if (user.isActive === false) {
      return NextResponse.json(
        { error: 'This account has been deactivated. Contact concierge for assistance.' },
        { status: 403 }
      );
    }

    const passwordMatches = await verifyPassword(parsed.data.password, user.passwordHash);
    if (!passwordMatches) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }
    if (
      (parsed.data.adminOnly && user.role !== 'admin') ||
      (parsed.data.customerOnly && user.role !== 'customer')
    ) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    const sessionPayload = {
      userId: String(user._id),
      email: user.email,
      name: user.name,
      role: user.role,
      authVersion: user.authVersion ?? 0,
    };

    const token = await signSessionToken(sessionPayload);
    const response = NextResponse.json({
      user: {
        id: String(user._id),
        name: user.name,
        email: user.email,
        role: user.role,
        city: user.city,
      },
    });

    const cookieOpts = getSessionCookieOptions(request);
    response.cookies.set(cookieOpts.name, token, {
      ...cookieOpts,
      ...(parsed.data.rememberMe ? { maxAge: 60 * 60 * 24 * 7 } : {}),
    });
    return response;
  } catch (err) {
    return handleApiError(err, 'Sign-in failed.');
  }
}
