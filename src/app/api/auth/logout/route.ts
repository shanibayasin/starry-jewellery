import { NextRequest, NextResponse } from 'next/server';
import { getSessionCookieOptions, verifySameOriginRequest } from '@/lib/auth';

export async function POST(request: NextRequest) {
  if (!verifySameOriginRequest(request)) {
    return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
  }
  const response = NextResponse.json({ ok: true });
  const cookieOpts = getSessionCookieOptions(request);
  response.cookies.set(cookieOpts.name, '', {
    ...cookieOpts,
    maxAge: 0,
  });
  return response;
}
