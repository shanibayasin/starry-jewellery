import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { isMongoConfigured, DatabaseNotConfiguredError } from '@/lib/db';
import { getHomepageCategorySettings } from '@/services/homepageCategorySettingsService';

export async function GET() {
  try {
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();
    const settings = await getHomepageCategorySettings();
    return NextResponse.json(
      { settings },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return handleApiError(error, 'Failed to load homepage category settings.');
  }
}
