import type { Metadata } from 'next';
import TrackOrderClient from './TrackOrderClient';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Track Your Order | starry Jewellery',
    description: 'Sign in to view order status and details for your starry Jewellery purchases.',
    path: '/track-order',
  });
}

export default function TrackOrderPage() {
  return <TrackOrderClient />;
}
