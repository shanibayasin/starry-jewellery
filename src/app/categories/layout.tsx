import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Jewellery Categories | starry Jewellery',
    description: 'Browse jewellery categories for women and men, including earrings, necklaces, rings, chains and bracelets.',
    path: '/categories',
  });
}

export default function CategoriesLayout({ children }: { children: ReactNode }) {
  return children;
}
