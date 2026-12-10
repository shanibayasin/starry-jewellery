'use client';

import Link from 'next/link';
import type { CategoryInfo } from '@/types/store';
import { HOME_CATEGORY_SLUGS } from '@/data/catalog';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

interface CategoryShowcaseProps {
  categories: CategoryInfo[];
}

export function CategoryShowcase({ categories }: CategoryShowcaseProps) {
  const { hydrated, homepageConfig, activeStoreCategories } = useStorefrontCms();

  if (hydrated && !homepageConfig.showCategories) {
    return null;
  }

  let displayCategories: CategoryInfo[];

  if (hydrated && activeStoreCategories.length > 0) {
    const selectedById = homepageConfig.featuredCategoryIds
      .map((id) => activeStoreCategories.find((c) => c.id === id))
      .filter((c): c is CategoryInfo => Boolean(c));

    if (selectedById.length > 0) {
      displayCategories = selectedById.slice(0, 6);
    } else {
      displayCategories = activeStoreCategories.slice(0, 6);
    }
  } else {
    const orderedCategories = HOME_CATEGORY_SLUGS.map((slug) =>
      categories.find((c) => c.slug === slug)
    ).filter((c): c is CategoryInfo => Boolean(c));

    displayCategories =
      orderedCategories.length >= 6 ? orderedCategories : categories.slice(0, 6);
  }

  if (displayCategories.length === 0) return null;

  const sectionHeading = homepageConfig.categoriesTitle || 'Shop by Category';

  return (
    <section aria-labelledby="shop-by-category-heading" className="py-10 lg:py-12 bg-[#FFF8F1]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        {/* Centered Flanked Heading */}
        <div className="flex items-center justify-center gap-4 sm:gap-6 mb-7">
          <span className="h-[1px] flex-1 max-w-[180px] bg-[#DEC5AD]" aria-hidden="true" />
          <h2
            id="shop-by-category-heading"
            className="font-serif text-[26px] sm:text-[32px] font-semibold text-[#3B2117] text-center whitespace-nowrap"
          >
            {sectionHeading}
          </h2>
          <span className="h-[1px] flex-1 max-w-[180px] bg-[#DEC5AD]" aria-hidden="true" />
        </div>

        {/* 6-Card Category Row */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
          {displayCategories.map((cat) => (
            <Link
              key={cat.slug}
              href={`/category/${cat.slug}`}
              className="group flex flex-col rounded-xl overflow-hidden bg-[#F7E9DB] border border-[#EAD4BF] shadow-[0_6px_16px_-10px_rgba(59,33,23,0.18)] hover:border-[#D8B878] hover:-translate-y-1 transition-all duration-300 ease-luxury"
            >
              <div className="aspect-[4/3] w-full overflow-hidden bg-[#FBF2E8]">
                <LuxuryImage
                  src={cat.image}
                  alt={cat.name}
                  objectPosition={cat.imagePosition ?? 'center center'}
                  className="w-full h-full object-cover transition-transform duration-500 ease-luxury group-hover:scale-105"
                />
              </div>
              <div className="bg-[#EED9C4] group-hover:bg-[#E7CCAFA8] px-2 py-2.5 text-center transition-colors">
                <h3 className="font-sans text-[13px] sm:text-sm font-semibold text-[#3B2117] leading-tight truncate">
                  {cat.name}
                </h3>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
