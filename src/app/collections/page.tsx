'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { getCollectionHref } from '@/lib/collectionRoutes';

export default function CollectionsPage() {
  const { activeStoreCollections } = useStorefrontCms();

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#FDF3E7] border-b border-[#EAD8C6] py-12">
        <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">
            Curated Capsules
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3B2117]">
            Signature Collections
          </h1>
          <p className="text-sm sm:text-base text-[#7A5B4C] max-w-2xl">
            Curated seasonal capsules uniting South Asian bridal artistry with refined modern essentials.
          </p>
        </div>
      </div>

      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-12 space-y-8">
        {activeStoreCollections.map((col, idx) => {
          const isSignatureSource = col.slug === 'luxury-collection';
          const title = isSignatureSource ? 'Signature Collection' : col.title;
          const subtitle = isSignatureSource
            ? col.subtitle.replace(/luxury/gi, 'signature')
            : col.subtitle;
          const description = isSignatureSource
            ? col.description.replace(/luxury/gi, 'signature')
            : col.description;

          return (
            <div
              key={col.slug}
              className="grid grid-cols-1 lg:grid-cols-12 bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl overflow-hidden shadow-[0_8px_24px_-14px_rgba(59,33,23,0.14)]"
            >
              <div
                className={`lg:col-span-6 aspect-[16/10] lg:aspect-auto bg-[#F1DFD0] ${
                  idx % 2 === 1 ? 'lg:order-2' : ''
                }`}
              >
                <LuxuryImage src={col.image} alt={title} />
              </div>
              <div className="lg:col-span-6 p-8 sm:p-12 flex flex-col justify-center space-y-4">
                <p className="text-xs font-semibold uppercase tracking-widest text-[#9A7138] tabular-nums">
                  {col.pieceCount} Curated {col.pieceCount === 1 ? 'Design' : 'Designs'}
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2117]">
                  {title}
                </h2>
                <p className="text-base font-medium text-[#5A2E1B]">{subtitle}</p>
                <p className="text-sm text-[#7A5B4C] leading-relaxed">{description}</p>
                <div className="pt-2">
                  <Link
                    href={getCollectionHref(col.slug)}
                    className="inline-flex items-center gap-2 px-6 py-3 bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] text-xs sm:text-sm font-semibold rounded-full transition-colors"
                  >
                    Explore {title}
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
