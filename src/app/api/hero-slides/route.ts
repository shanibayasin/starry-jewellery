import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { listHeroSlides } from '@/services/heroSlideService';

export async function GET() {
  try {
    const slides = await listHeroSlides(true);
    return NextResponse.json(
      { slides },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (error) {
    return handleApiError(error, 'Failed to load hero slides.');
  }
}
