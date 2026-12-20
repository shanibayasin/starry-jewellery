'use client';

import type { ReactNode } from 'react';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, ShoppingBag } from 'lucide-react';
import { ProductCard } from '@/components/product/ProductCard';
import type { Product } from '@/types/store';
import { useStore } from '@/context/StoreContext';

interface ProductGridSectionProps {
  id: string;
  heading: string;
  viewAllHref: string;
  products: Product[];
  showBadge?: boolean;
  footerBar?: ReactNode;
  presentation?: 'default' | 'newArrival' | 'discover' | 'editorialSale';
  variant?: 'default' | 'discover' | 'newArrivals' | 'everydayFinds';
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
  const { cartCount, setCartDrawerOpen } = useStore();
  const [unavailableImageIds, setUnavailableImageIds] = useState<Set<string>>(
    () => new Set()
  );
  if (products.length === 0) return null;
  const visibleProducts =
    variant === 'everydayFinds'
      ? products.filter((product) => !unavailableImageIds.has(product.id)).slice(0, 4)
      : products;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={
        variant === 'everydayFinds'
          ? 'bg-white py-7 sm:py-9 lg:py-10'
          : variant !== 'default'
          ? 'bg-[#FFFDF9] py-8 lg:py-10'
          : 'bg-[#FFFDF9] py-10 lg:py-12'
      }
    >
      <div
        className={`mx-auto ${
          variant === 'everydayFinds'
            ? 'px-5 sm:px-7 lg:px-12'
            : variant === 'newArrivals'
              ? 'px-5 sm:px-6 lg:px-8'
              : 'px-4 sm:px-6 lg:px-8'
        } ${
          variant !== 'default' ? 'max-w-[1920px]' : 'max-w-[1380px]'
        }`}
      >
        <div
          className={`flex items-end justify-between gap-4 ${
            variant === 'everydayFinds'
              ? 'mb-6 sm:mb-7 lg:mb-9'
              : variant !== 'default'
                ? 'mb-7 lg:mb-8'
                : 'mb-6'
          }`}
        >
          <h2
            id={`${id}-heading`}
            className={
              variant === 'everydayFinds'
                ? 'font-sans text-[27px] font-normal leading-tight tracking-[-0.045em] text-[#24211F] sm:text-[40px] lg:text-[54px]'
                : variant === 'discover'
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
            prefetch={false}
            className={
              variant === 'everydayFinds'
                ? 'inline-flex shrink-0 items-center whitespace-nowrap text-[12px] font-medium text-[#24211F] transition-colors hover:text-[#806744] sm:text-sm'
                : variant !== 'default'
                ? variant === 'newArrivals'
                  ? 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-[13px] font-normal text-[#24211F] underline underline-offset-4 transition-colors hover:text-[#5A2E1B] sm:text-base'
                  : 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-sm font-normal text-[#24211F] underline underline-offset-4 transition-colors hover:text-[#5A2E1B] sm:text-base'
                : 'inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#5A2E1B] transition-colors hover:text-[#2A1D17] sm:text-[13px]'
            }
          >
            <span>{viewAllLabel}</span>
            {variant !== 'discover' && variant !== 'everydayFinds' && (
              <ArrowUpRight className="h-3.5 w-3.5" />
            )}
          </Link>
        </div>

        <div
          className={`grid grid-cols-2 sm:gap-5 ${
            variant === 'everydayFinds'
              ? 'gap-x-4 gap-y-7 sm:gap-x-5 sm:gap-y-9 md:grid-cols-3 lg:grid-cols-4 lg:gap-x-7'
              : variant !== 'default'
              ? 'gap-5 md:grid-cols-3 lg:grid-cols-4 lg:gap-6'
              : 'gap-4 lg:grid-cols-4'
          }`}
        >
          {visibleProducts.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              showBadge={showBadge}
              presentation={presentation}
              onImageError={
                variant === 'everydayFinds'
                  ? () =>
                      setUnavailableImageIds((current) => {
                        const next = new Set(current);
                        next.add(product.id);
                        return next;
                      })
                  : undefined
              }
            />
          ))}
        </div>

        {footerBar}
      </div>
      {variant === 'everydayFinds' && (
        <button
          type="button"
          onClick={() => setCartDrawerOpen(true)}
          aria-label={`Open shopping bag (${cartCount} ${cartCount === 1 ? 'item' : 'items'})`}
          className="fixed right-4 top-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-white text-[#24211F] shadow-[0_6px_24px_rgba(27,24,20,0.12)] transition-transform duration-300 hover:-translate-y-0.5 sm:right-7 sm:top-7 sm:h-[68px] sm:w-[68px]"
        >
          <ShoppingBag className="h-[21px] w-[21px] stroke-[1.5]" />
          {cartCount > 0 && (
            <span className="absolute right-1 top-1 flex h-[19px] min-w-[19px] items-center justify-center rounded-full bg-[#9A7026] px-1 text-[10px] font-semibold leading-none text-white">
              {cartCount > 99 ? '99+' : cartCount}
            </span>
          )}
        </button>
      )}
    </section>
  );
}
