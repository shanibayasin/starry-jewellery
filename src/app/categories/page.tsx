'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

export default function CategoriesPage() {
  const { activeStoreCategories } = useStorefrontCms();
  const categories = activeStoreCategories;

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#FDF3E7] border-b border-[#EAD8C6] py-10">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-2.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">
            starry Directory
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#3B2117]">
            Explore All Categories
          </h1>
          <p className="text-sm sm:text-base text-[#7A5B4C] max-w-2xl">
            Explore {categories.length} jewellery categories for Women and Men, from everyday
            pieces to bridal and statement designs.
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-10 lg:py-14">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {categories.map((category) => (
            <Link
              key={category.slug}
              href={`/category/${category.slug}`}
              className="group flex flex-col bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl overflow-hidden hover:border-[#D8B878] hover:shadow-[0_14px_30px_-14px_rgba(59,33,23,0.22)] transition-all duration-200 hover:-translate-y-0.5"
            >
              <div className="aspect-[4/3] bg-[#F7EBDD] overflow-hidden">
                <LuxuryImage
                  src={category.image}
                  alt={category.name}
                  objectPosition={category.imagePosition ?? 'center center'}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="p-5 flex-1 flex flex-col justify-between gap-3">
                <div className="space-y-1.5">
                  <p className="text-xs text-[#7A5B4C] tabular-nums">
                    {category.audience} · {category.productCount ?? 0}{' '}
                    {(category.productCount ?? 0) === 1 ? 'Piece' : 'Pieces'}
                  </p>
                  <h2 className="font-serif text-2xl font-semibold text-[#3B2117] group-hover:text-[#5A2E1B] transition-colors">
                    {category.name}
                  </h2>
                  <p className="text-sm text-[#7A5B4C] leading-relaxed">{category.tagline}</p>
                </div>
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#5A2E1B] group-hover:underline">
                  Browse {category.name}
                  <ArrowRight className="w-3.5 h-3.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}
