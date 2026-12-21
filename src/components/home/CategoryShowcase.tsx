'use client';

import { useRef, type PointerEvent } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { CategoryInfo } from '@/types/store';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { isCategoryFeatured } from '@/lib/categorySelection';
import type { AdminHomepageConfig } from '@/types/admin';

interface CategoryShowcaseProps {
  categories: CategoryInfo[];
  categorySource: 'mongodb' | 'static';
  homepageConfig: AdminHomepageConfig;
}

export function CategoryShowcase({
  categories,
  categorySource,
  homepageConfig,
}: CategoryShowcaseProps) {
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  if (!homepageConfig.showCategories) {
    return null;
  }

  const categoryData = categorySource === 'mongodb' ? categories : [];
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

  const startDrag = (event: PointerEvent<HTMLUListElement>) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: PointerEvent<HTMLUListElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    const delta = event.clientX - drag.startX;
    if (Math.abs(delta) > 6) drag.moved = true;
    if (drag.moved) {
      event.preventDefault();
      event.currentTarget.scrollLeft = drag.scrollLeft - delta;
    }
  };

  const finishDrag = (event: PointerEvent<HTMLUListElement>) => {
    const drag = dragRef.current;
    if (!drag || drag.pointerId !== event.pointerId) return;

    if (drag.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
    dragRef.current = null;
  };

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
              className="max-w-[240px] font-sans text-[30px] font-normal leading-[1.02] text-[#171513] sm:max-w-none sm:text-[clamp(2rem,3vw,3rem)]"
            >
              {sectionHeading}
            </h2>
          </div>
          <Link
            href="/shop"
            prefetch={false}
            className="mt-7 inline-flex shrink-0 items-center gap-1.5 border-b border-[#24211E] pb-1 text-[13px] text-[#24211E] transition-colors duration-300 hover:border-[#A65A12] hover:text-[#A65A12] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#A65A12] sm:mb-1 sm:mt-0 sm:text-[15px]"
          >
            <span>All products</span>
            <ArrowUpRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <ul
          aria-label="Shop by category"
          className="category-scrollbar flex w-full snap-x snap-mandatory gap-1.5 overflow-x-auto sm:gap-5 xl:gap-7"
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={(event) => {
            if (!suppressClickRef.current) return;
            event.preventDefault();
            event.stopPropagation();
            suppressClickRef.current = false;
          }}
        >
          {displayCategories.map((cat) => (
            <li
              key={cat.slug}
              className="min-w-0 flex-[0_0_25%] snap-start sm:flex-[0_0_20%] xl:flex-[0_0_calc(12.5%_-_10.5px)]"
            >
              <Link
                href={`/category/${cat.slug}`}
                prefetch={false}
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
                <span className="text-[15px] font-normal leading-[1.25] text-[#171513] sm:text-[16px]">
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
