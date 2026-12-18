import type { Metadata } from 'next';
import BridalCollectionPage from '@/components/collections/BridalCollectionPage';
import { createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

export const metadata: Metadata = createPageMetadata({
  title: 'Bridal Jewellery Collections | starry Jewellery',
  description: 'Explore Nikkah, Barat, Walima, Mehndi and other bridal jewellery collections.',
  path: '/collections/bridal',
});

export default function BridalCollectionsPage() {
  return <BridalCollectionPage />;
}
