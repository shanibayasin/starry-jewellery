import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import CollectionDetailClient from './CollectionDetailClient';
import BridalCollectionPage from '@/components/collections/BridalCollectionPage';
import { BRIDAL_ROOT_COLLECTION } from '@/data/bridalCollections';
import {
  getActiveCollectionBySlug,
  listCollections,
} from '@/services/collectionService';
import { listProducts } from '@/services/productService';
import { createPageMetadata } from '@/lib/seo';

type RouteProps = { params: Promise<{ slug: string }> };

const resolveCollection = cache((slug: string) => getActiveCollectionBySlug(slug));

export const revalidate = 30;

export async function generateStaticParams() {
  const collections = await listCollections();
  return collections.map((collection) => ({ slug: collection.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await resolveCollection(slug);
  if (!collection || collection.isActive !== true) notFound();

  return createPageMetadata({
    title: `${collection.name} | starry Jewellery`,
    description: collection.description || collection.subtitle,
    path: `/collections/${encodeURIComponent(slug)}`,
    image: collection.image || undefined,
  });
}

export default async function CollectionPage({ params }: RouteProps) {
  const { slug } = await params;
  const collection = await resolveCollection(slug);
  if (!collection || collection.isActive !== true) {
    notFound();
  }

  if (collection.slug === BRIDAL_ROOT_COLLECTION.slug) {
    return <BridalCollectionPage />;
  }

  const productResult = await listProducts({
    collection: collection.slug,
    scope: collection.isBridalCollection ? 'bridal' : 'general',
    limit: 100,
  });
  return (
    <CollectionDetailClient
      slug={collection.slug}
      initialCollection={collection}
      initialProducts={productResult.products}
    />
  );
}
