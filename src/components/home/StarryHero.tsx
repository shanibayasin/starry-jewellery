'use client';

import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight } from 'lucide-react';

function FourPointStar() {
  return (
    <svg
      viewBox="0 0 16 16"
      fill="currentColor"
      aria-hidden="true"
      className="w-3 h-3 lg:w-3.5 lg:h-3.5 text-[#AD8B4E] shrink-0"
    >
      <path d="M8 1l1.45 4.45L14 7l-4.55 1.55L8 13l-1.45-4.45L2 7l4.55-1.55L8 1z" />
    </svg>
  );
}

export function ZarzaHero() {
  return (
    <section
      aria-label="Fine Jewelry — A Little More Sparkle"
      className="relative w-full overflow-hidden bg-[#F9F8F4] border-b border-[#EAE6DD]"
    >
      <div className="max-w-[1344px] mx-auto px-4 sm:px-7 md:px-10 lg:px-14 xl:px-[70px] pt-5 pb-9 sm:py-11 md:py-14 lg:py-[58px]">
        <div className="grid grid-cols-1 sm:grid-cols-12 items-center gap-6 sm:gap-6 md:gap-8 lg:gap-10">
          <div className="order-2 sm:order-1 sm:col-span-5 flex flex-col justify-center items-center text-center sm:items-start sm:text-left animate-hero-fade-up">
            <p className="text-[10px] sm:text-[9px] md:text-[10px] lg:text-[11.5px] font-sans font-normal uppercase tracking-[0.16em] text-[#80663F]">
              FINE JEWELRY
            </p>

            <h1 className="mt-2 sm:mt-2.5 lg:mt-4 font-serif font-normal text-[#161513] leading-[1.02] tracking-[-0.015em]">
              <span className="block text-[clamp(2.55rem,11vw,3.35rem)] sm:text-[clamp(2.75rem,5.2vw,4.55rem)] whitespace-nowrap">
                A Little More
              </span>
              <span className="block italic text-[clamp(2.55rem,11vw,3.35rem)] sm:text-[clamp(2.75rem,5.2vw,4.55rem)] whitespace-nowrap">
                Sparkle.
              </span>
            </h1>

            <p className="mt-3 sm:mt-3 lg:mt-5 text-[13px] sm:text-[11.5px] md:text-[13px] lg:text-[15.5px] text-[#35312B] leading-[1.55] max-w-[340px] sm:max-w-[430px]">
              Discover thoughtfully crafted jewelry designed to elevate everyday moments
              and mark life&apos;s most meaningful occasions.
            </p>

            <div className="mt-5 sm:mt-5 lg:mt-8 flex flex-wrap items-center justify-center sm:justify-start gap-4 sm:gap-4 lg:gap-6">
              <Link
                href="/shop"
                prefetch={false}
                className="group inline-flex items-center justify-center gap-2 h-[42px] sm:h-[36px] md:h-[40px] lg:h-[44px] px-5 sm:px-4 md:px-5 lg:px-7 rounded-full bg-[#151412] hover:bg-[#2C2721] text-[#FFFFFF] text-[12.5px] sm:text-[11px] md:text-[12px] lg:text-[13.5px] font-medium transition-colors duration-200 whitespace-nowrap"
              >
                <span>Shop the Collection</span>
                <ArrowRight className="w-3.5 h-3.5 lg:w-4 lg:h-4 stroke-[1.6] transition-transform duration-200 group-hover:translate-x-0.5" />
              </Link>

            </div>

            <div
              aria-hidden="true"
              className="mt-6 sm:mt-6 lg:mt-9 w-full max-w-[340px] sm:max-w-[420px] h-px bg-[#E5E1D8]"
            />

            <div className="mt-3.5 sm:mt-3.5 lg:mt-5 flex flex-wrap items-center justify-center sm:justify-start gap-x-3.5 sm:gap-x-3 lg:gap-x-5 gap-y-1.5 text-[10.5px] sm:text-[9.5px] md:text-[10.5px] lg:text-[11.5px] text-[#3B362F]">
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <FourPointStar />
                <span>Timeless Elegance</span>
              </span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <FourPointStar />
                <span> Crafted to Adore</span>
              </span>
              <span className="inline-flex items-center gap-1 whitespace-nowrap">
                <FourPointStar />
                <span>A Sparkle That Stays </span>
              </span>
            </div>
          </div>

          <div className="order-1 sm:order-2 sm:col-span-7 flex items-center justify-center sm:justify-end">
            <div className="relative w-full max-w-[666px] aspect-[666/484]">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute top-[4.8%] right-0 w-[47.5%] h-px bg-[#DBCEB5] z-0"
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-[4.8%] left-0 w-[47.5%] h-px bg-[#DBCEB5] z-0"
              />

              <Link
                href="/category/necklaces"
                prefetch={false}
                className="group absolute right-0 bottom-0 w-[52.85%] h-[91.5%] overflow-hidden bg-[#F3F0EA] z-0"
              >
                <Image
                  src="/images/exact_pendant.png"
                  alt="Gold floral locket pendant with crystal detailing"
                  fill
                  preload
                  fetchPriority="high"
                  quality={90}
                  sizes="(max-width: 639px) 52vw, (max-width: 1024px) 40vw, 30vw"
                  className="w-full h-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.03]"
                />
                <span className="absolute bottom-2 right-2 sm:bottom-3 sm:right-3 lg:bottom-3.5 lg:right-3.5 z-10 inline-flex items-center rounded-[4px] bg-[#FAF8F4]/90 backdrop-blur-md px-1.5 py-0.5 sm:px-2.5 sm:py-1 lg:px-3 lg:py-1.5 text-[7.5px] sm:text-[9px] md:text-[10px] lg:text-[11px] font-medium text-[#211E1A] shadow-[0_6px_18px_-8px_rgba(20,16,12,0.22)] whitespace-nowrap">
                  The Golden Bloom Edit
                </span>
              </Link>

              <Link
                href="/category/necklaces"
                prefetch={false}
                className="group absolute left-0 top-0 w-[53.15%] h-[90.9%] overflow-hidden bg-[#ECE8E2] border-r-[3px] border-b-[3px] border-[#F9F8F4] z-10"
              >
                <Image
                  src="/images/hero/bridal-model-final.png"
                  alt="Model wearing layered gold jewelry"
                  loading="eager"
                  fetchPriority="low"
                  fill
                  quality={90}
                  sizes="(max-width: 639px) 53vw, (max-width: 1024px) 41vw, 31vw"
                  style={{ objectPosition: '50% 96%' }}
                  className="w-full h-full object-cover scale-[1.52] origin-[50%_96%] transition-transform duration-700 ease-luxury group-hover:scale-[1.56]"
                />
                <span className="absolute bottom-2 left-2 sm:bottom-3 sm:left-3 lg:bottom-3.5 lg:left-3.5 z-10 inline-flex items-center rounded-[4px] bg-[#FAF8F4]/90 backdrop-blur-md px-1.5 py-0.5 sm:px-2.5 sm:py-1 lg:px-3 lg:py-1.5 text-[7.5px] sm:text-[9px] md:text-[10px] lg:text-[11px] font-medium text-[#211E1A] shadow-[0_6px_18px_-8px_rgba(20,16,12,0.22)] whitespace-nowrap">
                  Heritage Pearl Collection
                </span>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
