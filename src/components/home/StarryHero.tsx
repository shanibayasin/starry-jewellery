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
    <section
      aria-label="Featured Collection Hero"
      className="relative w-full overflow-hidden bg-[#F7ECE7]"
    >
      <div className="relative h-[245px] sm:h-[320px] lg:h-[500px] xl:h-[535px] w-full overflow-hidden">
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
        <div className="relative z-10 max-w-[1380px] mx-auto h-full px-4 sm:px-6 lg:px-10 flex items-center py-8 sm:py-12 lg:py-16">
          <div className="w-[56%] sm:w-[45%] lg:w-auto max-w-lg sm:max-w-xl text-left lg:text-center mx-0 lg:ml-12 xl:ml-20 space-y-3.5">
            <p className="lg:hidden text-[10px] sm:text-xs font-semibold tracking-[0.16em] uppercase text-[#5A2E1B]">
              Shop the latest
            </p>
            <h1 className="text-[#3B2117] leading-none">
              <span className="block lg:hidden font-serif font-normal text-[24px] sm:text-[32px] uppercase leading-[1.02] tracking-[-0.02em]">
                {current.scriptTitle} {current.serifTitle}
              </span>
              <span className="hidden lg:block font-script text-[48px] lg:text-[74px] text-[#542917] leading-[1.02] tracking-normal">
                {current.scriptTitle}
              </span>
              <span className="hidden lg:block font-serif font-normal text-[56px] tracking-[-0.015em] text-[#3B2117] -mt-1">
                {current.serifTitle}
              </span>
            </h1>

            <p className="hidden lg:block text-[15px] font-medium tracking-[0.02em] text-[#5A2E1B]">
              {current.subtitle}
            </p>

            {/* Delicate Gold Ornament Divider */}
            <div className="hidden lg:flex items-center justify-center gap-3 py-1" aria-hidden="true">
              <span className="h-[1px] w-24 sm:w-28 bg-[#BA8E5B]/75" />
              <span className="w-2 h-2 rotate-45 bg-[#8E6234]" />
              <span className="h-[1px] w-24 sm:w-28 bg-[#BA8E5B]/75" />
            </div>

            <div className="hidden lg:block pt-1">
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

        <div className="lg:hidden absolute z-20 right-5 bottom-3 w-[92px] h-[68px] sm:w-[128px] sm:h-[88px] rotate-[7deg] border-[4px] border-white shadow-lg">
          <LuxuryImage
            src={IMAGES.jhumkaEarrings}
            alt="Gold and pearl earrings"
            objectPosition="center"
            className="w-full h-full object-cover"
            loading="eager"
          />
        </div>
      </div>

      <div className="lg:hidden flex justify-center border-b border-[#E6D8D2] px-5 py-12 sm:py-14">
        <Link
          href={current.ctaHref}
          className="inline-flex h-[68px] w-full max-w-[370px] items-center justify-center border border-[#241D1A] px-5 text-center text-base sm:text-lg font-semibold uppercase tracking-[0.08em] text-[#241D1A] transition-colors hover:bg-[#241D1A] hover:text-[#FFF8F1]"
        >
          {current.ctaLabel}
        </Link>
      </div>

      {/* Desktop slide indicator */}
      {slides.length > 1 && (
        <div className="hidden lg:inline-flex absolute bottom-4 right-4 sm:bottom-5 sm:right-6 z-20 items-center gap-2 bg-[#2B170F]/80 backdrop-blur-sm text-[#FFF8F1] px-3 py-1.5 rounded-full text-xs font-medium tabular-nums">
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

      {/* Mobile slide controls */}
      {slides.length > 1 && (
        <nav
          aria-label="Hero slideshow controls"
          className="lg:hidden flex h-[68px] items-center justify-center gap-5 border-t border-[#E6D8D2]"
        >
          <button
            type="button"
            onClick={prevSlide}
            aria-label="Previous hero slide"
            className="p-1 text-[#3B2117] hover:text-[#8B6048]"
          >
            <ChevronLeft className="h-5 w-5" />
          </button>
          {slides.map((slide, index) => (
            <button
              key={slide.id}
              type="button"
              onClick={() => setSlideIndex(index)}
              aria-label={`Go to hero slide ${index + 1}`}
              aria-pressed={safeIndex === index}
              className={`h-4 w-4 rounded-full border transition-colors ${
                safeIndex === index
                  ? 'border-[#241D1A] bg-[#241D1A]'
                  : 'border-[#8B817D] bg-transparent'
              }`}
            />
          ))}
          <button
            type="button"
            onClick={nextSlide}
            aria-label="Next hero slide"
            className="p-1 text-[#3B2117] hover:text-[#8B6048]"
          >
            <ChevronRight className="h-5 w-5" />
          </button>
        </nav>
      )}
    </section>
  );
}
