'use client';

import { useEffect, useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import type { HeroSlide } from '@/types/heroSlide';

export function StarryHero({
  slides,
  unavailable = false,
}: {
  slides: HeroSlide[];
  unavailable?: boolean;
}) {
  const [slideIndex, setSlideIndex] = useState(0);
  const [paused, setPaused] = useState(false);
  const safeIndex = slides.length > 0 ? slideIndex % slides.length : 0;

  useEffect(() => {
    if (paused || slides.length < 2) return;
    const timer = window.setInterval(() => {
      setSlideIndex((current) => (current + 1) % slides.length);
    }, 5000);
    return () => window.clearInterval(timer);
  }, [paused, safeIndex, slides.length]);

  const previous = () => {
    setSlideIndex((current) => (current - 1 + slides.length) % slides.length);
  };
  const next = () => {
    setSlideIndex((current) => (current + 1) % slides.length);
  };

  if (slides.length === 0) {
    return (
      <section
        aria-label="Featured Collection Hero"
        className="relative flex min-h-[420px] items-center justify-center overflow-hidden bg-gradient-to-br from-[#F8E8D8] via-[#FFF8F1] to-[#E8D6C1] px-5 py-16 text-center sm:min-h-[480px] lg:min-h-[535px]"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-6 rounded-[2rem] border border-[#BA8E5B]/25 sm:inset-10"
        />
        <div className="relative mx-auto max-w-2xl">
          <p className="mb-4 text-xs font-semibold uppercase tracking-[0.24em] text-[#8E6234]">
            starry · Jewels &amp; Accessories
          </p>
          <h1 className="font-serif text-4xl font-medium leading-tight tracking-tight text-[#3B2117] sm:text-6xl">
            Timeless elegance,
            <br />
            thoughtfully curated.
          </h1>
          <p className="mx-auto mt-5 max-w-lg text-sm leading-relaxed text-[#6A4D3D] sm:text-base">
            {unavailable
              ? 'Our featured collection is temporarily unavailable. Please try again soon.'
              : 'A new collection of signature pieces is being curated. Explore the full collection in the meantime.'}
          </p>
          <Link
            href="/shop"
            className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#5E2D18] px-7 py-3.5 text-sm font-semibold text-[#FFF8F1] transition-colors hover:bg-[#421D0E]"
          >
            Explore the collection
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>
    );
  }

  return (
    <section
      aria-label="Featured Collection Hero"
      className="relative w-full overflow-hidden bg-[#FFF8F1]"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocusCapture={() => setPaused(true)}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
          setPaused(false);
        }
      }}
    >
      <div className="relative min-h-[460px] overflow-hidden sm:min-h-[500px] lg:min-h-[535px]">
        <div
          className="flex min-h-[460px] w-full transition-transform duration-700 ease-in-out motion-reduce:transition-none sm:min-h-[500px] lg:min-h-[535px]"
          style={{ transform: `translate3d(-${safeIndex * 100}%, 0, 0)` }}
        >
          {slides.map((slide, index) => {
            const isCurrent = index === safeIndex;
            return (
              <article
                key={slide.id}
                aria-hidden={!isCurrent}
                inert={!isCurrent}
                className="relative min-h-[460px] w-full shrink-0 overflow-hidden bg-[#F1DFD0] sm:min-h-[500px] lg:min-h-[535px]"
              >
                {slide.image && (
                  <Image
                    src={slide.image}
                    alt={slide.title}
                    fill
                    sizes="100vw"
                    preload={index === 0}
                    className="object-cover object-center"
                  />
                )}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#F7E5D3]/95 via-[#F7E5D3]/75 to-[#F7E5D3]/15 lg:via-[#F7E5D3]/65"
                />
                <div className="relative z-10 mx-auto flex min-h-[460px] max-w-[1380px] items-center px-6 py-14 sm:min-h-[500px] sm:px-10 lg:min-h-[535px] lg:px-20">
                  <div className="max-w-2xl">
                    {slide.tagline && (
                      <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#8E6234] sm:text-sm">
                        {slide.tagline}
                      </p>
                    )}
                    <h1 className="font-serif text-4xl font-medium leading-[1.05] tracking-tight text-[#3B2117] sm:text-6xl lg:text-7xl">
                      {slide.title}
                    </h1>
                    {slide.subtitle && (
                      <p className="mt-5 max-w-xl text-sm leading-relaxed text-[#5A2E1B] sm:text-base">
                        {slide.subtitle}
                      </p>
                    )}
                    <Link
                      href={slide.buttonLink}
                      className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#5E2D18] px-7 py-3.5 text-sm font-semibold text-[#FFF8F1] shadow-[0_10px_24px_-10px_rgba(59,33,23,0.45)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#421D0E]"
                    >
                      {slide.buttonText}
                      <ArrowRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        {slides.length > 1 && (
          <div className="absolute bottom-5 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3 rounded-full bg-[#2B170F]/80 px-3 py-2 text-[#FFF8F1] backdrop-blur-sm">
            <button
              type="button"
              onClick={previous}
              aria-label="Previous hero slide"
              className="p-1 transition-colors hover:text-[#D8B878]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <div role="group" aria-label="Hero slide navigation" className="flex items-center gap-1">
              {slides.map((slide, dotIndex) => (
                <button
                  key={slide.id}
                  type="button"
                  onClick={() => setSlideIndex(dotIndex)}
                  aria-label={`Go to slide ${dotIndex + 1}`}
                  aria-current={dotIndex === safeIndex ? 'true' : undefined}
                  className="flex h-5 w-4 items-center justify-center rounded-full"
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
              onClick={next}
              aria-label="Next hero slide"
              className="p-1 transition-colors hover:text-[#D8B878]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
