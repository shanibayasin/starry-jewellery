import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'About Starry Jewellery',
    description:
      'Explore the Starry Jewellery collection and find current details for everyday, occasion, and bridal pieces.',
    path: '/about',
  });
}

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
