import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import CategoryListingClient from './CategoryListingClient';
import { getCategoryBySlug } from '@/services/categoryService';
import { createPageMetadata } from '@/lib/seo';

type RouteProps = { params: Promise<{ slug: string }> };

export const dynamic = 'force-dynamic';

const resolveCategory = cache((slug: string) => getCategoryBySlug(slug));

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const canonicalSlug = slug === 'jewellery-sets' ? 'jewelry-sets' : slug;
  const category = await resolveCategory(canonicalSlug);
  if (!category || category.isActive !== true) notFound();

  return createPageMetadata({
    title: category.seoTitle || `${category.name} | starry Jewellery`,
    description:
      category.seoDescription || category.description || category.tagline,
    path: `/category/${encodeURIComponent(canonicalSlug)}`,
    image: category.image || undefined,
  });
}

export default async function CategoryPage({ params }: RouteProps) {
  const { slug } = await params;
  if (slug === 'jewellery-sets') {
    permanentRedirect('/category/jewelry-sets');
  }

  const category = await resolveCategory(slug);
  if (!category || category.isActive !== true) {
    notFound();
  }

  return <CategoryListingClient slug={slug} initialCategory={category} />;
}
