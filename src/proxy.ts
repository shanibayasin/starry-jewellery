import { NextResponse, type NextRequest } from 'next/server';
import { jwtVerify } from 'jose';

const SESSION_COOKIE_NAME = 'luxeora_session';

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname.replace(/\/+$/, '') || '/';
  const token = request.cookies.get(SESSION_COOKIE_NAME)?.value;
  const isAdminPage = pathname === '/admin' || pathname.startsWith('/admin/');
  const isAdminLogin = pathname === '/admin/login';
  const isAdminApi = pathname === '/api/admin' || pathname.startsWith('/api/admin/');

  if (isAdminPage && !isAdminLogin) {
    if (!token) {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }

    const secret = process.env.NEXTAUTH_SECRET?.trim();
    if (!secret || secret.length < 32) {
      return new NextResponse('Admin authentication is not configured.', { status: 503 });
    }

    try {
      const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
      if (payload.role !== 'admin') {
        return NextResponse.redirect(new URL('/admin/login', request.url));
      }
    } catch {
      return NextResponse.redirect(new URL('/admin/login', request.url));
    }
  }

  if (isAdminApi) {
    if (!token) {
      return NextResponse.json({ error: 'Authentication required.' }, { status: 401 });
    }
    const secret = process.env.NEXTAUTH_SECRET?.trim();
    if (!secret || secret.length < 32) {
      return NextResponse.json({ error: 'Authentication service is not configured.' }, { status: 503 });
    }
    try {
      const { payload } = await jwtVerify(token, new TextEncoder().encode(secret));
      if (payload.role !== 'admin') {
        return NextResponse.json({ error: 'Admin privileges required.' }, { status: 403 });
      }
    } catch {
      return NextResponse.json({ error: 'Invalid or expired session.' }, { status: 401 });
    }
  }

  return NextResponse.next();
}

export const config = {
  matcher: ['/admin', '/admin/:path*', '/api/admin/:path*'],
};
