import { NextRequest, NextResponse } from 'next/server';
import { handleApiError } from '@/lib/apiResponse';
import { requireAdmin } from '@/lib/auth';
import { faqContentSchema } from '@/lib/faqValidation';
import { DatabaseNotConfiguredError, isMongoConfigured } from '@/lib/db';
import { getFaqContent, saveFaqContent } from '@/services/faqService';

export const dynamic = 'force-dynamic';

export async function GET(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    return NextResponse.json({
      faq: await getFaqContent(),
      databaseConfigured: isMongoConfigured(),
    });
  } catch (error) {
    return handleApiError(error, 'Failed to load FAQ management data.');
  }
}

export async function PUT(request: NextRequest) {
  try {
    const auth = await requireAdmin(request);
    if ('response' in auth) return auth.response;
    if (!isMongoConfigured()) throw new DatabaseNotConfiguredError();

    const parsed = faqContentSchema.safeParse(await request.json());
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || 'Invalid FAQ content.' },
        { status: 400 }
      );
    }

    const { questions } = parsed.data;
    const duplicateQuestionText = new Set<string>();
    for (const question of questions) {
      const normalized = question.question.toLocaleLowerCase();
      if (duplicateQuestionText.has(normalized)) {
        return NextResponse.json(
          { error: `Duplicate question: ${question.question}` },
          { status: 400 }
        );
      }
      duplicateQuestionText.add(normalized);
    }

    const faq = await saveFaqContent(parsed.data);
    return NextResponse.json({ faq });
  } catch (error) {
    return handleApiError(error, 'Failed to save FAQ content.');
  }
}
