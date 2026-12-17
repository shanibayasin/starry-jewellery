'use client';

import type { ReactNode } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/types/store';

interface ProductGridSectionProps {
  id: string;
  heading: string;
  viewAllHref: string;
  products: Product[];
  showBadge?: boolean;
  footerBar?: ReactNode;
  presentation?: 'default' | 'newArrival' | 'discover';
  variant?: 'default' | 'discover' | 'newArrivals';
  viewAllLabel?: string;
}

export function ProductGridSection({
  id,
  heading,
  viewAllHref,
  products,
  showBadge = true,
  footerBar,
  presentation = 'default',
  variant = 'default',
  viewAllLabel = 'View all',
}: ProductGridSectionProps) {
  if (products.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={
        variant !== 'default'
          ? 'bg-[#FFFDF9] py-8 lg:py-10'
          : 'bg-[#FFFDF9] py-10 lg:py-12'
      }
    >
      <div
        className={`mx-auto ${
          variant === 'newArrivals' ? 'px-5 sm:px-6 lg:px-8' : 'px-4 sm:px-6 lg:px-8'
        } ${
          variant !== 'default' ? 'max-w-[1920px]' : 'max-w-[1380px]'
        }`}
      >
        <div
          className={`flex items-end justify-between gap-4 ${
            variant !== 'default' ? 'mb-7 lg:mb-8' : 'mb-6'
          }`}
        >
          <h2
            id={`${id}-heading`}
            className={
              variant === 'discover'
                ? 'font-sans text-[32px] font-normal tracking-[-0.035em] text-[#24211F] sm:text-[44px] lg:text-[56px]'
                : variant === 'newArrivals'
                  ? 'font-sans text-[26px] font-normal tracking-[-0.025em] text-[#24211F] sm:text-[36px] lg:text-[40px]'
                  : 'font-serif text-[26px] font-semibold tracking-[-0.01em] text-[#2A1D17] sm:text-[32px]'
            }
          >
            {heading}
          </h2>

          <Link
            href={viewAllHref}
            className={
              variant !== 'default'
                ? variant === 'newArrivals'
                  ? 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-normal text-[#24211F] underline underline-offset-4 transition-colors hover:text-[#5A2E1B] sm:text-base'
                  : 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-normal text-[#24211F] underline underline-offset-4 transition-colors hover:text-[#5A2E1B] sm:text-base'
                : 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#5A2E1B] transition-colors hover:text-[#2A1D17] sm:text-[13px]'
            }
          >
            <span>{viewAllLabel}</span>
            {variant !== 'discover' && <ArrowUpRight className="h-3.5 w-3.5" />}
          </Link>
        </div>

        <div
          className={`grid grid-cols-2 sm:gap-5 ${
            variant !== 'default'
              ? 'gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6'
              : 'gap-4 lg:grid-cols-4'
          }`}
        >
          {products.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showBadge={showBadge}
              presentation={presentation}
            />
          ))}
        </div>

        {footerBar}
      </div>
    </section>
  );
}
