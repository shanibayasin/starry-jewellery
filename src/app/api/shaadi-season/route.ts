import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { isMongoConfigured } from '@/lib/db';
import { getPublishedShaadiSeason } from '@/services/shaadiSeasonService';

export async function GET() {
  try {
    if (!isMongoConfigured()) {
      return NextResponse.json({
        isEnabled: false,
        title: 'From Dholki to Walima',
        description:
          'Ready-made jewellery deals for each day of the wedding. Scroll through the functions.',
        cards: [],
      });
    }
    const section = await getPublishedShaadiSeason();
    return NextResponse.json(section, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load Shaadi Season content.');
  }
}
