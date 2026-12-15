import type { Metadata } from 'next';
import type { ReactNode } from 'react';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Contact the Concierge | starry Jewellery',
    description: 'Contact starry for order assistance, product guidance, boutique details and jewellery consultations.',
    path: '/contact',
  });
}

export default function ContactLayout({ children }: { children: ReactNode }) {
  return children;
}
