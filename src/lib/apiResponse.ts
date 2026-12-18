import { NextResponse } from 'next/server';
import { DatabaseNotConfiguredError } from './db';

export function handleApiError(err: unknown, fallbackMessage = 'Request failed.'): NextResponse {
  if (err instanceof DatabaseNotConfiguredError) {
    return NextResponse.json(
      {
        error:
          'MongoDB Atlas is not configured. Add MONGODB_URI to your environment variables to enable database operations.',
        code: 'DB_NOT_CONFIGURED',
      },
      { status: 503 }
    );
  }

  if (err && typeof err === 'object' && 'code' in err && (err as { code?: number }).code === 11000) {
    return NextResponse.json(
      { error: 'A record with that unique value already exists.' },
      { status: 409 }
    );
  }

  if (
    err &&
    typeof err === 'object' &&
    'status' in err &&
    typeof (err as { status?: unknown }).status === 'number' &&
    'message' in err &&
    typeof (err as { message?: unknown }).message === 'string'
  ) {
    const status = (err as { status: number }).status;
    if (status >= 400 && status < 600) {
      return NextResponse.json({ error: (err as { message: string }).message }, { status });
    }
  }

  if (err instanceof Error) {
    return NextResponse.json({ error: err.message }, { status: 400 });
  }

  return NextResponse.json({ error: fallbackMessage }, { status: 500 });
}
