import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Shop Jewellery for Women & Men | starry Jewellery',
    description: 'Explore women’s, men’s and unisex jewellery, from everyday pieces to distinctive occasion designs.',
    path: '/shop',
  });
}

export default function ShopLayout({ children }: { children: ReactNode }) {
  return children;
}
