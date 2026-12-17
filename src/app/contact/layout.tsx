import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Contact Support | Starry Jewellery',
    description:
      'Contact Starry Jewellery support with product questions or order assistance. Verified contact options are shown when configured.',
    path: '/contact',
  });
}

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
