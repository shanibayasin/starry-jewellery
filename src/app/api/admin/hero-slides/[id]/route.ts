import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { heroSlideUpdateSchema } from '@/lib/heroSlideValidation';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { deleteHeroSlide, updateHeroSlide } from '@/services/heroSlideService';

function rejectCrossOrigin(request: NextRequest): NextResponse | null {
  return verifySameOriginRequest(request)
    ? null
    : NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
}

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const originError = rejectCrossOrigin(request);
    if (originError) return originError;
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = heroSlideUpdateSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid hero slide.' },
        { status: 400 }
      );
    }
    if (Object.keys(parsed.data).length === 0) {
      return NextResponse.json({ error: 'At least one slide field is required.' }, { status: 400 });
    }
    const { id } = await context.params;
    const slide = await updateHeroSlide(id, parsed.data);
    if (!slide) return NextResponse.json({ error: 'Hero slide not found.' }, { status: 404 });
    return NextResponse.json({ slide });
  } catch (error) {
    return handleApiError(error, 'Failed to update hero slide.');
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    const originError = rejectCrossOrigin(request);
    if (originError) return originError;
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const { id } = await context.params;
    if (!(await deleteHeroSlide(id))) {
      return NextResponse.json({ error: 'Hero slide not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error, 'Failed to delete hero slide.');
  }
}
