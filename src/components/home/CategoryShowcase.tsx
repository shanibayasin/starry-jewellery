'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { CategoryInfo } from '@/types/store';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { isCategoryFeatured } from '@/lib/categorySelection';

interface CategoryShowcaseProps {
  categories: CategoryInfo[];
  categorySource: 'mongodb' | 'static';
}

export function CategoryShowcase({ categories, categorySource }: CategoryShowcaseProps) {
  const { hydrated, homepageConfig, mongoStoreCategories } = useStorefrontCms();

  if (hydrated && !homepageConfig.showCategories) {
    return null;
  }

  const categoryData =
    hydrated
      ? mongoStoreCategories
      : categorySource === 'mongodb'
        ? categories
        : [];
  const activeCategories = categoryData
    .filter((category) => category.isActive === true)
    .sort((left, right) => (left.sortOrder ?? 0) - (right.sortOrder ?? 0));

  const featuredCategories = activeCategories.filter(
    (category) =>
      category.showOnHomepage === true ||
      isCategoryFeatured(category, homepageConfig.featuredCategoryIds)
  );

  const displayCategories = [
    ...featuredCategories,
    ...activeCategories.filter(
      (category) =>
        !featuredCategories.some(
          (featuredCategory) => featuredCategory.id === category.id
        )
    ),
  ].slice(0, 8);

  if (displayCategories.length === 0) return null;

  const sectionEyebrow = homepageConfig.categoriesEyebrow || 'Make it yours';
  const sectionHeading = homepageConfig.categoriesTitle || 'Find your kind of jewellery';

  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="bg-white py-7 sm:py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-start justify-between gap-2 sm:mb-9 sm:items-end sm:gap-5">
          <div className="min-w-0">
            <p className="mb-4 text-[11px] font-medium uppercase tracking-[0.20em] text-[#A65A12] sm:mb-2 sm:text-sm">
              {sectionEyebrow}
            </p>
            <h2
              id="shop-by-category-heading"
              className="max-w-[240px] font-sans text-[32px] font-normal leading-[1.02] text-[#171513] sm:max-w-none sm:text-[clamp(2rem,4vw,3.5rem)]"
            >
              {sectionHeading}
            </h2>
          </div>
          <Link
            href="/shop"
            className="mt-7 inline-flex shrink-0 items-center gap-1.5 border-b border-[#24211E] pb-1 text-[13px] text-[#24211E] transition-colors duration-300 hover:border-[#A65A12] hover:text-[#A65A12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65A12] sm:mb-1 sm:mt-0 sm:text-base"
          >
            <span>All products</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <ul
          aria-label="Shop by category"
          className="grid grid-cols-4 gap-x-1.5 gap-y-7 sm:gap-x-5 sm:gap-y-8 xl:grid-cols-8 xl:gap-7"
        >
          {displayCategories.map((cat) => (
            <li key={cat.slug} className="min-w-0">
              <Link
                href={`/category/${cat.slug}`}
                aria-label={`Shop ${cat.name}`}
                className="group flex h-full flex-col items-center text-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65A12]"
              >
                <span className="mb-3 block aspect-square w-full overflow-hidden rounded-full border border-[#E8E1D9] bg-[#F6F0EA]">
                  <LuxuryImage
                    src={cat.image}
                    alt={cat.name}
                    objectPosition={cat.imagePosition ?? 'center center'}
                    className="h-full w-full object-cover transition-transform duration-500 ease-luxury group-hover:scale-105 group-focus-visible:scale-105"
                  />
                </span>
                <span className="text-[15px] font-normal leading-[1.25] text-[#171513]">
                  {cat.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
