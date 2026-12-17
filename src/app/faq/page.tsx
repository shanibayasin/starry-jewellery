import type { Metadata } from 'next';
import { createPageMetadata } from '@/lib/seo';
import { FaqPageClient } from '@/components/faq/FaqPageClient';
import { getPublicFaqContent } from '@/services/faqService';

export const dynamic = 'force-dynamic';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'FAQs & Help Center | Starry Jewellery',
    description:
      'Find answers about Starry Jewellery orders, payments, delivery, returns, care, and bridal collections.',
    path: '/faq',
  });
}

export default async function FAQPage() {
  const { faq, warning } = await getPublicFaqContent();
  return <FaqPageClient initialContent={faq} dataWarning={warning} />;
}
