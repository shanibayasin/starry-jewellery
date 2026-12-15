import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin, verifySameOriginRequest } from '@/lib/auth';
import { saleCampaignSchema } from '@/lib/saleCampaignValidation';
import {
  deleteSaleCampaign,
  updateSaleCampaign,
} from '@/services/saleCampaignService';

export async function PUT(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const parsed = saleCampaignSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid sale campaign.' },
        { status: 400 }
      );
    }
    const { id } = await context.params;
    const campaign = await updateSaleCampaign(id, parsed.data);
    if (!campaign) return NextResponse.json({ error: 'Sale campaign not found.' }, { status: 404 });
    return NextResponse.json({ campaign });
  } catch (error) {
    return handleApiError(error, 'Failed to update sale campaign.');
  }
}

export async function DELETE(
  request: NextRequest,
  context: { params: Promise<{ id: string }> }
) {
  try {
    if (!verifySameOriginRequest(request)) {
      return NextResponse.json({ error: 'Cross-origin request rejected.' }, { status: 403 });
    }
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    const { id } = await context.params;
    if (!(await deleteSaleCampaign(id))) {
      return NextResponse.json({ error: 'Sale campaign not found.' }, { status: 404 });
    }
    return NextResponse.json({ ok: true });
  } catch (error) {
    return handleApiError(error, 'Failed to delete sale campaign.');
  }
}
