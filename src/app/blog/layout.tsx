import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Journal | Jewellery Care & Style | starry Jewellery',
    description: 'Read practical jewellery care guidance, styling ideas and stories from the starry journal.',
    path: '/blog',
  });
}

export default function BlogLayout({ children }: { children: ReactNode }) {
  return children;
}
