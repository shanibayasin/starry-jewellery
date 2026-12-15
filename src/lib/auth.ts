import bcrypt from 'bcryptjs';
import { SignJWT, jwtVerify } from 'jose';
import { cookies } from 'next/headers';
import { NextRequest, NextResponse } from 'next/server';
import { connectDB, isMongoConfigured } from './db';
import { UserModel } from '@/models/User';

export const SESSION_COOKIE_NAME = 'starry_session';

export interface SessionPayload {
  userId: string;
  email: string;
  name: string;
  role: 'customer' | 'admin';
  authVersion?: number;
}

function getJwtSecret(): Uint8Array {
  const envSecret = process.env.NEXTAUTH_SECRET?.trim();
  if (!envSecret || envSecret.length < 32) {
    throw new Error('NEXTAUTH_SECRET must be set to at least 32 characters.');
  }
  return new TextEncoder().encode(envSecret);
}

export async function hashPassword(plain: string): Promise<string> {
  return bcrypt.hash(plain, 12);
}

export async function verifyPassword(plain: string, hash: string): Promise<boolean> {
  return bcrypt.compare(plain, hash);
}

export async function signSessionToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: 'HS256' })
    .setIssuedAt()
    .setExpirationTime('7d')
    .sign(getJwtSecret());
}

export async function verifySessionToken(token: string): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getJwtSecret());
    if (
      typeof payload.userId === 'string' &&
      typeof payload.email === 'string' &&
      typeof payload.name === 'string' &&
      (payload.role === 'customer' || payload.role === 'admin') &&
      (payload.authVersion === undefined || typeof payload.authVersion === 'number')
    ) {
      return {
        userId: payload.userId,
        email: payload.email,
        name: payload.name,
        role: payload.role,
        authVersion: payload.authVersion,
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function getSessionCookieOptions(request?: NextRequest) {
  const proto =
    request?.headers.get('x-forwarded-proto') ??
    (request?.url.startsWith('https://') ? 'https' : 'http');
  const isHttps = proto === 'https' || process.env.NODE_ENV === 'production';

  return {
    name: SESSION_COOKIE_NAME,
    httpOnly: true,
    path: '/',
    secure: isHttps,
    sameSite: 'lax' as const,
  };
}

export function verifySameOriginRequest(request: NextRequest): boolean {
  const origin = request.headers.get('origin');
  if (!origin) return true; // Non-browser or same-origin navigation

  const forwardedHost = request.headers.get('x-forwarded-host');
  const host = forwardedHost || request.headers.get('host');
  if (!host) return false;

  try {
    const originHost = new URL(origin).host;
    return originHost === host;
  } catch {
    return false;
  }
}

export async function getAuthSession(request?: NextRequest): Promise<SessionPayload | null> {
  let token: string | undefined;

  if (request) {
    const authHeader = request.headers.get('authorization');
    if (authHeader?.startsWith('Bearer ')) {
      token = authHeader.slice(7).trim();
    } else {
      token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
    }
  } else {
    const cookieStore = await cookies();
    token = cookieStore.get(SESSION_COOKIE_NAME)?.value;
  }

  if (!token) return null;
  const session = await verifySessionToken(token);
  if (!session) return null;

  if (isMongoConfigured()) {
    try {
      await connectDB();
      const user = await UserModel.findById(session.userId)
        .select('role isActive email name authVersion')
        .lean();
      if (
        !user ||
        user.isActive === false ||
        Number(user.authVersion ?? 0) !== Number(session.authVersion ?? 0)
      ) {
        return null;
      }
      return {
        userId: String(user._id),
        email: user.email,
        name: user.name,
        role: user.role,
      };
    } catch {
      return null;
    }
  }

  return session;
}

export async function requireAuth(
  request: NextRequest
): Promise<{ session: SessionPayload } | { response: NextResponse }> {
  if (!request.headers.get('authorization') && !verifySameOriginRequest(request)) {
    return {
      response: NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 }),
    };
  }
  const session = await getAuthSession(request);
  if (!session) {
    return {
      response: NextResponse.json({ error: 'Authentication required.' }, { status: 401 }),
    };
  }
  return { session };
}

export async function requireAdmin(
  request: NextRequest
): Promise<{ session: SessionPayload } | { response: NextResponse }> {
  if (!verifySameOriginRequest(request)) {
    return {
      response: NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 }),
    };
  }

  const auth = await requireAuth(request);
  if ('response' in auth) return auth;

  if (auth.session.role !== 'admin') {
    return {
      response: NextResponse.json({ error: 'Admin privileges required.' }, { status: 403 }),
    };
  }
  return auth;
}
