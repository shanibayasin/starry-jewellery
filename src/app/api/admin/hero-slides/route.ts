import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { heroSlideInputSchema } from '@/lib/heroSlideValidation';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { createHeroSlide, listHeroSlides } from '@/services/heroSlideService';

function rejectCrossOrigin(request: NextRequest): NextResponse | null {
  return verifySameOriginRequest(request)
    ? null
    : NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
}

export async function GET(request: NextRequest) {
  try {
    const originError = rejectCrossOrigin(request);
    if (originError) return originError;
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const slides = await listHeroSlides();
    return NextResponse.json({ slides }, { headers: { 'Cache-Control': 'no-store' } });
  } catch (error) {
    return handleApiError(error, 'Failed to load hero slides.');
  }
}

export async function POST(request: NextRequest) {
  try {
    const originError = rejectCrossOrigin(request);
    if (originError) return originError;
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = heroSlideInputSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid hero slide.' },
        { status: 400 }
      );
    }
    const slide = await createHeroSlide(parsed.data);
    return NextResponse.json({ slide }, { status: 201 });
  } catch (error) {
    return handleApiError(error, 'Failed to create hero slide.');
  }
}
