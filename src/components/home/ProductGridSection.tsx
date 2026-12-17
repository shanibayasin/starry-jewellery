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
  presentation?: 'default' | 'newArrival';
}

export function ProductGridSection({
  id,
  heading,
  viewAllHref,
  products,
  showBadge = true,
  footerBar,
  presentation = 'default',
}: ProductGridSectionProps) {
  if (products.length === 0) return null;

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className="bg-[#FFFDF9] py-10 lg:py-12"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="mb-6 flex items-end justify-between gap-4">
          <h2
            id={`${id}-heading`}
            className="font-serif text-[26px] font-semibold tracking-[-0.01em] text-[#2A1D17] sm:text-[32px]"
          >
            {heading}
          </h2>

          <Link
            href={viewAllHref}
            className="inline-flex shrink-0 items-center gap-1.5 whitespace-nowrap text-xs font-medium text-[#5A2E1B] transition-colors hover:text-[#2A1D17] sm:text-[13px]"
          >
            <span>View all</span>
            <ArrowUpRight className="h-3.5 w-3.5" />
          </Link>
        </div>

        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4 sm:gap-5">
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
