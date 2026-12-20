'use client';

import Link from 'next/link';
import { ArrowDown, ArrowRight } from 'lucide-react';
import type { AdminHomepageConfig } from '@/types/admin';

export function ZarzaHero({
  homepageConfigOverride: _homepageConfigOverride,
}: {
  homepageConfigOverride?: AdminHomepageConfig;
}) {
  return (
    <section
      aria-label="The Bridal Heritage Atelier — Heirlooms of Grace"
      className="relative w-full overflow-hidden bg-[#261D15] text-[#FAF5EC]"
    >
      <div className="relative w-full min-h-[640px] h-[calc(100svh-98px)] max-h-[820px] sm:h-[620px] sm:min-h-[450px] sm:max-h-[620px] lg:h-[620px] flex flex-col justify-between overflow-hidden">
        <img
          src="/images/hero/bridal-attached-reference.png"
          alt="Radiant Pakistani bridal woman wearing a pearl mathapatti, gold pearl jhumkas, layered polki and pearl necklace, and mint-sage coral-embroidered outfit in a sunlit stone courtyard"
          loading="eager"
          className="sm:hidden absolute inset-0 w-full h-full object-cover object-[50%_18%] select-none pointer-events-none"
        />

        <img
          src="/images/hero/bridal-attached-reference.png"
          alt="Radiant Pakistani bridal woman on the right side wearing gold pearl jhumkas, layered black-backed polki and pearl necklace, floral baby's breath hair accent, and mint-sage coral-embroidered outfit against warm sunlit pavilion arches"
          loading="eager"
          className="hidden sm:block absolute right-0 top-0 h-full w-[50%] object-cover object-[50%_18%] select-none pointer-events-none"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 sm:hidden"
          style={{
            background:
              'linear-gradient(to bottom, rgba(28,21,15,0) 0%, rgba(28,21,15,0.06) 38%, rgba(24,18,13,0.56) 60%, rgba(20,15,10,0.82) 82%, rgba(16,12,8,0.9) 100%)',
          }}
        />
        <div
          aria-hidden="true"
          className="hidden sm:block pointer-events-none absolute inset-0"
          style={{
            background:
              'linear-gradient(90deg, rgba(38,29,21,1) 0%, rgba(38,29,21,1) 50%, rgba(38,29,21,0) 50%)',
          }}
        />

        <div aria-hidden="true" className="flex-1 sm:flex-none sm:h-8 lg:h-14" />

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 xl:px-[76px] pb-5 sm:py-4 lg:py-8 flex flex-col justify-center">
          <div className="max-w-[540px] animate-hero-fade-up">
            <p className="inline-flex items-center gap-2 text-[9.5px] sm:text-[9.5px] md:text-[10.5px] lg:text-[11.5px] font-sans font-medium uppercase tracking-[0.22em] text-[#E5C88B]">
              <span aria-hidden="true">✦</span>
              <span>THE BRIDAL HERITAGE ATELIER</span>
            </p>

            <h1 className="mt-2 sm:mt-2.5 lg:mt-4 font-serif text-[#FCF8F0] leading-[0.94] tracking-[-0.015em]">
              <span className="block text-[clamp(2.9rem,12vw,4.2rem)] sm:text-[clamp(3.1rem,5.9vw,5.65rem)] font-normal">
                Heirlooms
              </span>
              <span className="block italic text-[clamp(2.75rem,11.2vw,3.95rem)] sm:text-[clamp(2.95rem,5.6vw,5.3rem)] font-normal bg-gradient-to-r from-[#FFF9EE] via-[#F2DEC0] to-[#E2C289] bg-clip-text text-transparent pr-2 -mt-0.5">
                of Grace.
              </span>
            </h1>

            <p className="mt-3 sm:mt-3.5 lg:mt-5 text-[12px] sm:text-[11.5px] md:text-[13px] lg:text-[15px] text-[#F4EDE0]/92 leading-[1.58] max-w-[218px] sm:max-w-[330px] md:max-w-[390px] lg:max-w-[455px]">
              Handcrafted bridal heirlooms and everyday treasures designed to elevate your
              moments. Each piece pairs delicate pearl artistry with timeless Pakistani
              charm, forged in 22K gold.
            </p>

            <div className="mt-5 sm:mt-5 lg:mt-8 flex flex-col sm:flex-row sm:flex-wrap items-start sm:items-center gap-2.5 sm:gap-3 lg:gap-4 max-w-[208px] sm:max-w-none">
              <Link
                href="/shop"
                className="group w-full sm:w-auto inline-flex items-center justify-center gap-2 lg:gap-2.5 h-[40px] sm:h-[38px] md:h-[42px] lg:h-[48px] px-4 sm:px-5 lg:px-7 rounded-full bg-[#181411] hover:bg-[#2A211B] text-[#EED4A2] text-[11.5px] sm:text-[11px] md:text-[12px] lg:text-[13.5px] font-medium border border-[#E5C88B]/32 shadow-[0_0_24px_-6px_rgba(229,200,139,0.34),0_12px_28px_-10px_rgba(0,0,0,0.75)] transition-all duration-200 whitespace-nowrap"
              >
                <span>Explore the Collection</span>
                <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-[1.6] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>
              <Link
                href="/contact"
                className="hidden sm:inline-flex items-center justify-center h-[38px] md:h-[42px] lg:h-[48px] px-5 lg:px-7 rounded-full border border-[#F1E4C8]/55 bg-[#FFF8F0]/10 text-[#FFF8F0] text-[11px] md:text-[12px] lg:text-[13.5px] font-medium whitespace-nowrap backdrop-blur-sm transition-colors hover:bg-[#FFF8F0]/16"
              >
                Book an Atelier Consultation
              </Link>
            </div>
          </div>

          <Link
            href="/category/necklaces"
            className="sm:hidden group absolute bottom-5 right-3.5 z-20 w-[112px] rounded-[13px] p-1.5 bg-[#EADBC6]/74 backdrop-blur-md border border-[#F2E2C5]/82 shadow-[0_18px_40px_-14px_rgba(16,10,6,0.52)] transition-transform duration-300 hover:-translate-y-1 shrink-0"
          >
            <div className="w-full aspect-[4/4.2] rounded-[9px] overflow-hidden bg-[#F7F3EC]">
              <img
                src="/images/hero/floral-pearl-pendant-final.png"
                alt="Macro close-up of handcrafted gold and diamond floral pendant resting on soft draped white silk"
                loading="eager"
                className="w-full h-full object-cover object-center transition-transform duration-500 ease-luxury group-hover:scale-[1.06]"
              />
            </div>
            <p className="mt-1.5 mb-0.5 text-center text-[8.8px] font-medium text-[#221A14] tracking-[0.01em] leading-tight">
              Detail: Floral Pearl Pendant
            </p>
          </Link>
        </div>

        <Link
          href="/category/necklaces"
          className="hidden sm:block group absolute bottom-6 right-6 md:bottom-7 md:right-8 lg:bottom-9 lg:right-11 xl:bottom-11 xl:right-14 z-20 w-[132px] md:w-[156px] lg:w-[192px] rounded-[14px] lg:rounded-[16px] p-1.5 lg:p-2 bg-[#E9DAC5]/62 hover:bg-[#EDE0CE]/76 backdrop-blur-md border border-[#F4E6CB]/82 shadow-[0_22px_50px_-16px_rgba(16,10,6,0.52)] transition-all duration-300 hover:-translate-y-1"
        >
          <div className="w-full aspect-[4/4.1] rounded-[10px] lg:rounded-[11px] overflow-hidden bg-[#F8F4ED]">
            <img
              src="/images/hero/floral-pearl-pendant-final.png"
              alt="Macro close-up of handcrafted gold and diamond floral pendant resting on soft draped white silk"
              loading="eager"
              className="w-full h-full object-cover object-center transition-transform duration-500 ease-luxury group-hover:scale-[1.06]"
            />
          </div>
          <p className="mt-1.5 lg:mt-2 mb-0.5 text-center text-[9.5px] md:text-[10px] lg:text-[11.5px] font-medium text-[#221A14] tracking-[0.01em] leading-tight">
            Detail: Floral Pearl Pendant
          </p>
        </Link>

        <div className="relative z-10 max-w-[1440px] w-full mx-auto px-5 sm:px-8 lg:px-14 xl:px-[76px] pb-4 sm:pb-5 lg:pb-8 flex items-center justify-between gap-3 text-[9.5px] sm:text-[9.5px] md:text-[10.5px] lg:text-[11.5px] text-[#F1E7D5]/92 tracking-[0.025em]">
          <div className="flex flex-wrap items-center gap-x-2.5 sm:gap-x-3 lg:gap-x-4 gap-y-1">
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <span className="text-[#E5C88B]" aria-hidden="true">✦</span>
              <span>22K &amp; 18K Certified Gold</span>
            </span>
            <span aria-hidden="true" className="text-[#E5C88B]/65">•</span>
            <span className="inline-flex items-center gap-1 whitespace-nowrap">
              <span className="text-[#E5C88B]" aria-hidden="true">✦</span>
              <span className="sm:hidden">Handcrafted Artistry</span>
              <span className="hidden sm:inline">Handcrafted Heirloom Artistry</span>
            </span>
            <span aria-hidden="true" className="hidden sm:inline text-[#E5C88B]/65">•</span>
            <span className="hidden sm:inline-flex items-center gap-1 whitespace-nowrap">
              <span className="text-[#E5C88B]" aria-hidden="true">✦</span>
              <span>Worldwide Insured Shipping</span>
            </span>
          </div>

          <Link
            href="/featured-products"
            className="sm:hidden inline-flex items-center gap-1 text-[#F4EBD9]/90 hover:text-[#FFFFFF] transition-colors whitespace-nowrap shrink-0"
          >
            <span>Browse Collections</span>
            <ArrowDown className="w-3 h-3 stroke-[1.6]" />
          </Link>
        </div>
      </div>
    </section>
  );
}
