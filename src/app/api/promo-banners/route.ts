import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { isMongoConfigured, DatabaseNotConfiguredError } from '@/lib/db';
import { getHomepagePromoBanners } from '@/services/homepagePromoBannerService';

export async function GET() {
  try {
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();
    const promoBanners = await getHomepagePromoBanners();
    return NextResponse.json(
      { promoBanners },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return handleApiError(error, 'Failed to load homepage banners.');
  }
}
