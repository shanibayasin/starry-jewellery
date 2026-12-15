import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Shop Jewellery for Women & Men | starry Jewellery',
    description:
      'Explore bridal sets, earrings, necklaces, rings, bangles and chains at starry. Find thoughtfully designed jewellery for every style, with delivery across Pakistan.',
    path: '/shop',
  });
}

export default function ShopLayout({ children }: { children: ReactNode }) {
  return children;
}
