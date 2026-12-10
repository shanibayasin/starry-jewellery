import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { seedCatalogToMongo } from '@/services/seedService';

export async function POST(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;

    if (!isMongoConfigured()) {
      throw new DatabaseNotConfiguredError();
    }

    const summary = await seedCatalogToMongo();
    return NextResponse.json({ ok: true, summary });
  } catch (err) {
    return handleApiError(err, 'Failed to seed catalog.');
  }
}
