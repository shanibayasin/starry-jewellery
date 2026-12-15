import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Curated Jewellery Collections | starry Jewellery',
    description: 'Explore curated jewellery collections for weddings, everyday wear and special occasions.',
    path: '/collections',
  });
}

export default function CollectionsLayout({ children }: { children: ReactNode }) {
  return children;
}
