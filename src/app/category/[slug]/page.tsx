import { cache } from 'react';
import { Suspense } from 'react';
import type { Metadata } from 'next';
import { notFound, permanentRedirect } from 'next/navigation';
import CategoryListingClient from './CategoryListingClient';
import { getCategoryBySlug } from '@/services/categoryService';
import { listCategories } from '@/services/categoryService';
import { createPageMetadata } from '@/lib/seo';

type RouteProps = { params: Promise<{ slug: string }> };

export const revalidate = 30;

export async function generateStaticParams() {
  const { categories } = await listCategories({ scope: 'all' });
  return categories.map((category) => ({ slug: category.slug }));
}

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

  return (
    <Suspense
      fallback={
        <div
          className="min-h-[60vh] bg-[#FFF8F1]"
          aria-label="Loading category"
        />
      }
    >
      <CategoryListingClient slug={slug} initialCategory={category} />
    </Suspense>
  );
}
