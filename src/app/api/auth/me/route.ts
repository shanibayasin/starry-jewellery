import { NextRequest, NextResponse } from 'next/server';
import { getAuthSession } from '@/lib/auth';

export async function GET(request: NextRequest) {
  const session = await getAuthSession(request);
  const isAdminPortal = request.nextUrl.searchParams.get('portal') === 'admin';
  const visibleSession =
    session?.role === 'admin' && !isAdminPortal ? null : session;

  return NextResponse.json({
    user: visibleSession
      ? {
          id: visibleSession.userId,
          name: visibleSession.name,
          email: visibleSession.email,
          role: visibleSession.role,
        }
      : null,
  });
}
