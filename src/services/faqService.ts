import { DEFAULT_FAQ_CONTENT } from '@/data/defaultFaq';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { FaqContentModel } from '@/models/FaqContent';
import type { FaqContent } from '@/types/faq';

const FAQ_CONTENT_KEY = 'help-center';
const DATABASE_UNAVAILABLE_ERRORS = new Set([
  'MongooseServerSelectionError',
  'MongoServerSelectionError',
  'MongoNetworkError',
  'MongoTopologyClosedError',
]);

export interface PublicFaqContentResult {
  faq: FaqContent;
  warning?: string;
}

function isDatabaseUnavailable(error: unknown): boolean {
  return error instanceof Error && DATABASE_UNAVAILABLE_ERRORS.has(error.name);
}

function mapFaqContent(document: {
  title: string;
  subtitle: string;
  categories: FaqContent['categories'];
  questions: FaqContent['questions'];
  updatedAt?: Date;
}): FaqContent {
  return {
    title: document.title,
    subtitle: document.subtitle,
    categories: document.categories.map((category) => ({
      id: category.id,
      name: category.name,
      displayOrder: category.displayOrder,
      isActive: category.isActive,
    })),
    questions: document.questions.map((question) => ({
      id: question.id,
      categoryId: question.categoryId,
      question: question.question,
      answer: question.answer,
      links: question.links.map((link) => ({ label: link.label, href: link.href })),
      displayOrder: question.displayOrder,
      isActive: question.isActive,
      needsConfiguration: question.needsConfiguration,
    })),
    ...(document.updatedAt
      ? { updatedAt: document.updatedAt.toISOString() }
      : {}),
  };
}

export async function getFaqContent(): Promise<FaqContent> {
  if (!isMongoConfigured()) return DEFAULT_FAQ_CONTENT;

  await connectDB();
  const document = await FaqContentModel.findOne({ key: FAQ_CONTENT_KEY }).lean();
  return document ? mapFaqContent(document) : DEFAULT_FAQ_CONTENT;
}

export async function getPublicFaqContent(): Promise<PublicFaqContentResult> {
  if (!isMongoConfigured()) return { faq: DEFAULT_FAQ_CONTENT };

  try {
    return { faq: await getFaqContent() };
  } catch (error) {
    if (!isDatabaseUnavailable(error)) throw error;

    console.error('Could not load saved FAQs; serving the starter FAQ content.', error);
    return {
      faq: DEFAULT_FAQ_CONTENT,
      warning:
        'The latest store-published answers could not be loaded. These starter answers may not include recent updates; contact support to confirm current policies.',
    };
  }
}

export async function saveFaqContent(content: FaqContent): Promise<FaqContent> {
  await connectDB();
  const document = await FaqContentModel.findOneAndUpdate(
    { key: FAQ_CONTENT_KEY },
    {
      $set: {
        title: content.title,
        subtitle: content.subtitle,
        categories: content.categories,
        questions: content.questions,
      },
      $setOnInsert: { key: FAQ_CONTENT_KEY },
    },
    { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true }
  ).lean();

  if (!document) throw new Error('FAQ content could not be saved.');
  return mapFaqContent(document);
}
