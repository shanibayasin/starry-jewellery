'use client';

import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import { IMAGES } from '@/data/catalog';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

export function PromoBanners({ maxDiscountPercent }: { maxDiscountPercent: number }) {
  const { homepageConfig } = useStorefrontCms();
  const [bridalPromo, salePromo] = homepageConfig.promoBanners;

  const showFirst = bridalPromo ? bridalPromo.active : true;
  const showSecond =
    (salePromo ? salePromo.active : true) && homepageConfig.showSaleBanner;
  const configuredSaleTitle = salePromo?.title?.trim();
  const saleTitle =
    maxDiscountPercent > 0
      ? configuredSaleTitle && !/\d+\s*%/.test(configuredSaleTitle)
        ? configuredSaleTitle
        : `Up to ${maxDiscountPercent}% OFF`
      : configuredSaleTitle && !/\d+\s*%/.test(configuredSaleTitle)
        ? configuredSaleTitle
        : 'Sale on Selected Items';

  if (!showFirst && !showSecond) return null;

  return (
    <section aria-label="Promotional Collections" className="py-6 lg:py-8 bg-[#FFF8F1]">
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div
          className={`grid grid-cols-1 ${
            showFirst && showSecond ? 'md:grid-cols-2' : 'md:grid-cols-1'
          } gap-4 sm:gap-5`}
        >
          {/* Left Banner: Bridal Collection */}
          {showFirst && (
            <Link
              href="/collections/bridal"
              aria-label="Explore the Bridal Collection"
              className="group relative block h-[190px] sm:h-[220px] rounded-xl overflow-hidden bg-[#4E1A12] shadow-[0_10px_24px_-12px_rgba(59,33,23,0.3)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-12px_rgba(59,33,23,0.4)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B878]"
            >
              <div className="absolute inset-0">
                <LuxuryImage
                  src={bridalPromo?.image || IMAGES.heroBridal}
                  alt={bridalPromo?.title || 'STARRY Bridal Collection'}
                  objectPosition="right center"
                  className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#3D120C]/92 via-[#5E1A12]/65 to-transparent"
              />
              <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-center items-start space-y-2">
                <h2 className="font-script text-[38px] sm:text-[44px] font-normal text-[#FFF8F1] leading-none">
                  {bridalPromo?.title || 'Bridal Collection'}
                </h2>
                <p className="text-xs sm:text-sm text-[#F1DFD0] font-normal">
                  {bridalPromo?.subtitle || 'For Your Special Day'}
                </p>
                <div className="pt-1.5">
                  <span className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#F1DFD0] text-[#3B2117] group-hover:bg-[#D8B878] text-xs font-semibold transition-colors shadow-sm whitespace-nowrap">
                    <span>{bridalPromo?.ctaLabel || 'Explore Now'}</span>
                    <ArrowRight className="w-3.5 h-3.5 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          )}

          {/* Right Banner: live discount promotion */}
          {showSecond && (
            <Link
              href="/sale"
              aria-label="Shop discounted items"
              className="group relative block h-[190px] sm:h-[220px] rounded-xl overflow-hidden bg-[#F1DFD0] border border-[#E5CEB8] shadow-[0_10px_24px_-12px_rgba(59,33,23,0.2)] transition-shadow duration-300 hover:shadow-[0_16px_34px_-12px_rgba(59,33,23,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B878]"
            >
              <div className="absolute inset-0">
                <LuxuryImage
                  src={salePromo?.image || IMAGES.zarzaGiftBox}
                  alt={saleTitle}
                  objectPosition="right center"
                  className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
                />
              </div>
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-r from-[#F1DFD0] via-[#F1DFD0]/92 to-transparent"
              />
              <div className="relative z-10 h-full p-6 sm:p-8 flex flex-col justify-center items-start space-y-2">
                <h2 className="font-serif text-[32px] sm:text-[38px] font-semibold text-[#3B2117] leading-none">
                  {saleTitle}
                </h2>
                <p className="text-xs sm:text-sm text-[#5A2E1B] font-medium">
                  {salePromo?.subtitle || 'On Selected Items'}
                </p>
                <div className="pt-2">
                  <span className="inline-flex items-center gap-1.5 px-5 py-2 rounded-full bg-[#5A2E1B] text-[#FFF8F1] group-hover:bg-[#3B2117] text-xs font-semibold transition-colors shadow-sm whitespace-nowrap">
                    <span>{salePromo?.ctaLabel || 'Shop Sale'}</span>
                    <ArrowRight className="w-3.5 h-3.5 text-[#D8B878] transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </div>
            </Link>
          )}
        </div>
      </div>
    </section>
  );
}
