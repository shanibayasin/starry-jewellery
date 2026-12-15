'use client';

import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { CategoryInfo } from '@/types/store';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

interface CategoryShowcaseProps {
  categories: CategoryInfo[];
  categorySource: 'mongodb' | 'static';
}

export function CategoryShowcase({ categories, categorySource }: CategoryShowcaseProps) {
  const { hydrated, homepageConfig, mongoStoreCategories } = useStorefrontCms();

  if (hydrated && !homepageConfig.showCategories) {
    return null;
  }

  const mongoCategories =
    mongoStoreCategories.length > 0
      ? mongoStoreCategories
      : categorySource === 'mongodb'
        ? categories
        : [];
  const selectedById = homepageConfig.featuredCategoryIds
    .map((id) => mongoCategories.find((category) => category.id === id))
    .filter((category): category is CategoryInfo => Boolean(category));
  const displayCategories = (
    selectedById.length > 0 ? selectedById : mongoCategories
  ).slice(0, 8);

  if (displayCategories.length === 0) return null;

  const sectionHeading = homepageConfig.categoriesTitle || 'Find your kind of jewellery';

  return (
    <section
      aria-labelledby="shop-by-category-heading"
      className="bg-white py-10 sm:py-12 lg:py-14"
    >
      <div className="mx-auto max-w-[1800px] px-4 sm:px-6 lg:px-8">
        <div className="mb-7 flex items-end justify-between gap-5 sm:mb-9">
          <div className="min-w-0">
            <p className="mb-2 text-xs font-medium uppercase tracking-[0.2em] text-[#A65A12] sm:text-sm">
              Make it yours
            </p>
            <h2
              id="shop-by-category-heading"
              className="font-sans text-[clamp(2rem,4vw,3.5rem)] font-normal leading-[1.08] tracking-[-0.055em] text-[#24211E]"
            >
              {sectionHeading}
            </h2>
          </div>
          <Link
            href="/shop"
            className="mb-1 inline-flex shrink-0 items-center gap-2 border-b border-[#24211E] pb-1 text-sm text-[#24211E] transition-colors duration-300 hover:border-[#A65A12] hover:text-[#A65A12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65A12] sm:text-base"
          >
            <span>All products</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <ul
          aria-label="Shop by category"
          className="category-scrollbar -mx-4 flex snap-x snap-mandatory gap-5 overflow-x-auto overscroll-x-contain px-4 pb-2 scroll-smooth sm:-mx-6 sm:gap-6 sm:px-6 lg:-mx-8 lg:gap-7 lg:px-8 xl:mx-0 xl:grid xl:grid-cols-8 xl:gap-7 xl:overflow-visible xl:px-0"
        >
          {displayCategories.map((cat) => (
            <li
              key={cat.slug}
              className="w-36 flex-none snap-start sm:w-40 md:w-44 lg:w-48 xl:w-auto"
            >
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
                <span className="text-sm font-normal leading-snug text-[#171513] sm:text-base">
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
