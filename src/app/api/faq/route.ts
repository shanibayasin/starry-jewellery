import { NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { getPublicFaqContent } from '@/services/faqService';

export const dynamic = 'force-dynamic';

export async function GET() {
  try {
    return NextResponse.json(await getPublicFaqContent());
  } catch (error) {
    return handleApiError(error, 'Failed to load FAQ content.');
  }
}
