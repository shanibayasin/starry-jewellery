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
import { getCollectionRouteSlug } from '@/lib/collectionRoutes';
import { createPageMetadata } from '@/lib/seo';

type RouteProps = { params: Promise<{ slug: string }> };

const resolveCollection = cache((slug: string) => getActiveCollectionBySlug(slug));
const SIGNATURE_ROUTE_SLUG = 'signature';
const SIGNATURE_SOURCE_SLUG = 'luxury-collection';

function getSourceSlug(slug: string) {
  return slug === SIGNATURE_ROUTE_SLUG ? SIGNATURE_SOURCE_SLUG : slug;
}

export const revalidate = 30;

export async function generateStaticParams() {
  const collections = await listCollections();
  const canonicalSlugs = new Set(collections.map((collection) => collection.slug));
  const params = new Map<string, { slug: string }>();
  for (const collection of collections) {
    params.set(collection.slug, { slug: collection.slug });
    const routeSlug = getCollectionRouteSlug(collection.slug);
    if (routeSlug !== collection.slug && !canonicalSlugs.has(routeSlug)) {
      params.set(routeSlug, { slug: routeSlug });
    }
  }
  if (
    collections.some((collection) => collection.slug === SIGNATURE_SOURCE_SLUG) &&
    !canonicalSlugs.has(SIGNATURE_ROUTE_SLUG)
  ) {
    params.set(SIGNATURE_ROUTE_SLUG, { slug: SIGNATURE_ROUTE_SLUG });
  }
  return [...params.values()];
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const isSignaturePage = slug === SIGNATURE_ROUTE_SLUG;
  const collection = await resolveCollection(getSourceSlug(slug));
  if (!collection || collection.isActive !== true) notFound();

  return createPageMetadata({
    title: `${isSignaturePage ? 'Signature Collection' : collection.name} | starry Jewellery`,
    description: isSignaturePage
      ? (collection.description || collection.subtitle).replace(/luxury/gi, 'signature')
      : collection.description || collection.subtitle,
    path: isSignaturePage
      ? '/collections/signature'
      : `/collections/${encodeURIComponent(slug)}`,
    image: collection.image || undefined,
  });
}

export default async function CollectionPage({ params }: RouteProps) {
  const { slug } = await params;
  const isSignaturePage = slug === SIGNATURE_ROUTE_SLUG;
  const collection = await resolveCollection(getSourceSlug(slug));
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
      signaturePresentation={isSignaturePage}
      referencePresentation
    />
  );
}
