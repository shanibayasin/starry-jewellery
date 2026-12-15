import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CollectionDetailClient from './CollectionDetailClient';
import { getActiveCollectionBySlug } from '@/services/collectionService';
import { createPageMetadata } from '@/lib/seo';

type RouteProps = { params: Promise<{ slug: string }> };

const resolveCollection = cache((slug: string) => getActiveCollectionBySlug(slug));

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await resolveCollection(slug);
  if (!collection || collection.isActive !== true) notFound();

  return createPageMetadata({
    title: `${collection.name} | starry Jewellery`,
    description: collection.description || collection.subtitle,
    path: `/collections/${encodeURIComponent(collection.slug)}`,
    image: collection.image || undefined,
  });
}

export default async function CollectionPage({ params }: RouteProps) {
  const { slug } = await params;
  const collection = await resolveCollection(slug);
  if (!collection || collection.isActive !== true) {
    notFound();
  }

  return <CollectionDetailClient slug={collection.slug} initialCollection={collection} />;
}
