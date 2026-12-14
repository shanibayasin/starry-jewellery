'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { IMAGES } from '@/data/catalog';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

function splitHeadline(headline: string): { scriptTitle: string; serifTitle: string } {
  const words = headline.trim().split(/\s+/);
  if (words.length >= 4) {
    return {
      scriptTitle: words.slice(0, 2).join(' '),
      serifTitle: words.slice(2).join(' '),
    };
  }
  if (words.length >= 2) {
    return {
      scriptTitle: words.slice(0, Math.ceil(words.length / 2)).join(' '),
      serifTitle: words.slice(Math.ceil(words.length / 2)).join(' '),
    };
  }
  return { scriptTitle: headline || 'Timeless Elegance', serifTitle: 'in Every Detail' };
}

export function StarryHero() {
  const { homepageConfig } = useStorefrontCms();
  const [slideIndex, setSlideIndex] = useState(0);

  const slides = useMemo(() => {
    const active = homepageConfig.heroBanners.filter((b) => b.active);
    if (active.length > 0) {
      return active.map((b) => {
        const { scriptTitle, serifTitle } = splitHeadline(b.title);
        return {
          id: b.id,
          image: b.image || IMAGES.starryHeroBridal,
          alt: b.title,
          scriptTitle,
          serifTitle,
          subtitle: b.subtitle,
          ctaLabel: b.ctaLabel || 'Shop the Collection',
          ctaHref: b.ctaLink || '/shop',
        };
      });
    }
    return [
      {
        id: 'fallback',
        image: IMAGES.starryHeroBridal,
        alt: 'starry Women’s Jewelry Bridal Collection',
        scriptTitle: 'Timeless Elegance',
        serifTitle: 'in Every Detail',
        subtitle: 'Women’s Jewelry  •  Bridal Sets  •  Pearl  •  Gold',
        ctaLabel: 'Shop the Collection',
        ctaHref: '/shop',
      },
    ];
  }, [homepageConfig.heroBanners]);

  const safeIndex = slideIndex % slides.length;
  const current = slides[safeIndex];

  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % slides.length);

  return (
    <section aria-label="Featured Collection Hero" className="relative w-full overflow-hidden bg-[#F1DFD0]">
      <div className="relative min-h-[380px] sm:min-h-[440px] lg:h-[500px] xl:h-[535px] w-full overflow-hidden">
        {/* Background Luxury Photography */}
        <div className="absolute inset-0">
          <LuxuryImage
            src={current.image}
            alt={current.alt}
            objectPosition="right center"
            loading="eager"
            className="w-full h-full object-cover object-right transition-transform duration-700 ease-luxury"
          />
        </div>

        {/* Soft Warm Peach-Ivory Editorial Scrim */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#F7E5D3]/92 via-[#F7E5D3]/68 sm:via-[#F7E5D3]/48 to-transparent"
        />

        {/* Centered-Left Editorial Headline & CTA */}
        <div className="relative z-10 max-w-[1380px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center py-12 sm:py-16">
          <div className="max-w-lg sm:max-w-xl text-center mx-auto lg:mx-0 lg:ml-12 xl:ml-20 space-y-3.5">
            <h1 className="text-[#3B2117] leading-none">
              <span className="block font-script text-[48px] sm:text-[62px] lg:text-[74px] text-[#542917] leading-[1.02] tracking-normal">
                {current.scriptTitle}
              </span>
              <span className="block font-serif font-normal text-[36px] sm:text-[48px] lg:text-[56px] tracking-[-0.015em] text-[#3B2117] -mt-1">
                {current.serifTitle}
              </span>
            </h1>

            <p className="text-xs sm:text-[15px] font-medium tracking-[0.02em] text-[#5A2E1B]">
              {current.subtitle}
            </p>

            {/* Delicate Gold Ornament Divider */}
            <div className="flex items-center justify-center gap-3 py-1" aria-hidden="true">
              <span className="h-[1px] w-24 sm:w-28 bg-[#BA8E5B]/75" />
              <span className="w-2 h-2 rotate-45 bg-[#8E6234]" />
              <span className="h-[1px] w-24 sm:w-28 bg-[#BA8E5B]/75" />
            </div>

            <div className="pt-1">
              <Link
                href={current.ctaHref}
                className="inline-flex items-center justify-center gap-2.5 px-7 py-3 rounded-full bg-[#5E2D18] text-[#FFF8F1] hover:bg-[#421D0E] text-sm font-medium tracking-wide shadow-[0_10px_24px_-10px_rgba(59,33,23,0.45)] transition-all duration-200 hover:-translate-y-0.5 whitespace-nowrap"
              >
                <span>{current.ctaLabel}</span>
                <ArrowRight className="w-4 h-4 text-[#FFF8F1]" />
              </Link>
            </div>
          </div>
        </div>

        {/* Slide Indicator Pill Bottom Right */}
        {slides.length > 1 && (
          <div className="absolute bottom-4 right-4 sm:bottom-5 sm:right-6 z-20 inline-flex items-center gap-2 bg-[#2B170F]/80 backdrop-blur-sm text-[#FFF8F1] px-3 py-1.5 rounded-full text-xs font-medium tabular-nums">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Previous hero slide"
              className="hover:text-[#D8B878] transition-colors cursor-pointer p-0.5"
            >
              <ChevronLeft className="w-3.5 h-3.5" />
            </button>
            <span>
              {safeIndex + 1} / {slides.length}
            </span>
            <button
              type="button"
              onClick={nextSlide}
              aria-label="Next hero slide"
              className="hover:text-[#D8B878] transition-colors cursor-pointer p-0.5"
            >
              <ChevronRight className="w-3.5 h-3.5" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
