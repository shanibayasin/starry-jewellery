import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { heroSlideReorderSchema } from '@/lib/heroSlideValidation';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { reorderHeroSlides } from '@/services/heroSlideService';

export async function PATCH(request: NextRequest) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = heroSlideReorderSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid hero slide order.' },
        { status: 400 }
      );
    }
    const slides = await reorderHeroSlides(parsed.data.slideIds);
    if (!slides) {
      return NextResponse.json(
        { error: 'The submitted order must include every slide exactly once.' },
        { status: 400 }
      );
    }
    return NextResponse.json({ slides });
  } catch (error) {
    return handleApiError(error, 'Failed to reorder hero slides.');
  }
}
