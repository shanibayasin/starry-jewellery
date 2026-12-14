'use client';

import { useMemo, useRef, useState, type PointerEvent } from 'react';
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
  const swipeStart = useRef<{ x: number; y: number } | null>(null);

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
  const prevSlide = () =>
    setSlideIndex((prev) => (prev - 1 + slides.length) % slides.length);
  const nextSlide = () =>
    setSlideIndex((prev) => (prev + 1) % slides.length);

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    if (
      slides.length <= 1 ||
      event.button !== 0 ||
      (event.target instanceof Element && event.target.closest('a, button'))
    ) {
      return;
    }

    swipeStart.current = { x: event.clientX, y: event.clientY };
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeStart.current;
    swipeStart.current = null;
    if (!start) return;

    const deltaX = event.clientX - start.x;
    const deltaY = event.clientY - start.y;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY)) return;

    if (deltaX < 0) nextSlide();
    else prevSlide();
  };

  return (
    <section
      aria-label="Featured Collection Hero"
      className="relative w-full overflow-hidden bg-[#FFF8F1]"
    >
      <div className="relative w-full overflow-hidden bg-[#FFF8F1] lg:h-[500px] xl:h-[535px]">
        <div
          className="relative w-full touch-pan-y select-none overflow-hidden lg:h-full"
          onPointerDown={handlePointerDown}
          onPointerUp={handlePointerUp}
          onPointerCancel={() => {
            swipeStart.current = null;
          }}
          onDragStart={(event) => event.preventDefault()}
        >
          <div
            className="flex w-full will-change-transform transition-transform duration-700 ease-in-out motion-reduce:transition-none lg:h-full"
            style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
          >
            {slides.map((slide, index) => {
              const isCurrent = index === safeIndex;
              const isCurrentOrAdjacent =
                isCurrent ||
                index === (safeIndex + 1) % slides.length ||
                index === (safeIndex - 1 + slides.length) % slides.length;

              return (
                <article
                  key={slide.id}
                  aria-hidden={!isCurrent}
                  inert={!isCurrent}
                  className="relative w-full shrink-0 bg-[#FFF8F1] lg:h-full"
                >
                  <div className="relative h-[250px] w-full overflow-hidden bg-[#F1DFD0] sm:h-[320px] lg:absolute lg:inset-0 lg:h-full">
                    <LuxuryImage
                      src={slide.image}
                      alt={slide.alt}
                      objectPosition="right center"
                      loading={isCurrentOrAdjacent ? 'eager' : 'lazy'}
                      className="h-full w-full object-cover"
                    />

                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 hidden bg-gradient-to-r from-[#F7E5D3]/92 via-[#F7E5D3]/68 sm:via-[#F7E5D3]/48 to-transparent lg:block"
                    />
                  </div>

                  <div className="relative z-10 mx-auto w-full max-w-[1380px] bg-[#FFF8F1] px-5 py-9 sm:px-6 sm:py-12 lg:absolute lg:inset-0 lg:flex lg:h-full lg:items-center lg:bg-transparent lg:px-10 lg:py-16">
                    <div className="mx-auto max-w-[360px] space-y-4 text-center sm:max-w-xl sm:space-y-5 lg:mx-0 lg:ml-12 lg:space-y-3.5 xl:ml-20">
                      <div className="flex items-center justify-center gap-3 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#7A5738] lg:hidden">
                        <span aria-hidden="true" className="h-px w-12 bg-[#BA8E5B]/80" />
                        <span>Wear. Express. Shine.</span>
                      </div>

                      <h1 className="text-[#3B2117] leading-none">
                        <span className="hero-title-first block text-[42px] leading-[1.02] tracking-normal text-[#3B2117] sm:text-[54px] lg:text-[74px] lg:text-[#542917]">
                          {slide.scriptTitle}
                        </span>
                        <span className="hero-title-second -mt-1 block text-[48px] font-normal leading-[0.95] tracking-[-0.015em] text-[#956747] sm:text-[60px] lg:text-[56px] lg:text-[#3B2117]">
                          {slide.serifTitle}
                        </span>
                      </h1>

                      <p className="mx-auto max-w-[34ch] text-base leading-relaxed text-[#5A2E1B] sm:text-[15px] sm:font-medium sm:tracking-[0.02em]">
                        {slide.subtitle}
                      </p>

                      <div
                        className="hidden items-center justify-center gap-3 py-1 lg:flex"
                        aria-hidden="true"
                      >
                        <span className="h-[1px] w-24 bg-[#BA8E5B]/75 sm:w-28" />
                        <span className="h-2 w-2 rotate-45 bg-[#8E6234]" />
                        <span className="h-[1px] w-24 bg-[#BA8E5B]/75 sm:w-28" />
                      </div>

                      <div className="pt-1">
                        <Link
                          href={slide.ctaHref}
                          className="inline-flex w-full max-w-[360px] items-center justify-center gap-2.5 whitespace-nowrap rounded-full bg-[#5E2D18] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.12em] text-[#FFF8F1] shadow-[0_10px_24px_-10px_rgba(59,33,23,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#421D0E] sm:w-auto sm:py-3 sm:text-sm sm:normal-case sm:tracking-wide"
                        >
                          <span>{slide.ctaLabel}</span>
                          <ArrowRight className="h-4 w-4 text-[#FFF8F1]" />
                        </Link>
                      </div>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
          {slides.length > 1 && (
            <div className="absolute left-1/2 top-[202px] z-20 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-[#2B170F]/80 px-3 py-1.5 text-[#FFF8F1] backdrop-blur-sm sm:top-[272px] lg:bottom-5 lg:top-auto">
              <button
                type="button"
                onClick={prevSlide}
                aria-label="Previous hero slide"
                className="cursor-pointer p-0.5 transition-colors hover:text-[#D8B878]"
              >
                <ChevronLeft className="h-3.5 w-3.5" />
              </button>
              <div
                role="group"
                aria-label="Hero slide navigation"
                className="flex items-center gap-1"
              >
                {slides.map((_, dotIndex) => (
                  <button
                    key={dotIndex}
                    type="button"
                    onClick={() => setSlideIndex(dotIndex)}
                    aria-label={`Go to slide ${dotIndex + 1}`}
                    aria-current={dotIndex === safeIndex ? 'true' : undefined}
                    className="flex h-5 w-3 cursor-pointer items-center justify-center rounded-full"
                  >
                    <span
                      className={`block rounded-full transition-all duration-300 ${
                        dotIndex === safeIndex
                          ? 'h-2 w-2 bg-[#D8B878]'
                          : 'h-1.5 w-1.5 bg-[#FFF8F1]/65'
                      }`}
                    />
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={nextSlide}
                aria-label="Next hero slide"
                className="cursor-pointer p-0.5 transition-colors hover:text-[#D8B878]"
              >
                <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
