import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Our Story | starry Jewellery',
    description: 'Discover starry’s approach to thoughtful design, heritage craft and jewellery for women and men.',
    path: '/about',
  });
}

export default function AboutLayout({ children }: { children: ReactNode }) {
  return children;
}
