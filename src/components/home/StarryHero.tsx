'use client';

import { useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { HeroSlideImageFrame } from '@/components/home/HeroSlideImageFrame';
import type { HeroSlide } from '@/types/heroSlide';

export function StarryHero({ slides }: { slides: HeroSlide[] }) {
  const baseSlide = slides[0];
  const displaySlides: HeroSlide[] = baseSlide
    ? [
        { ...baseSlide, id: 'festive-hero', image: '/images/hero/hero-new-reference.png', mobileImage: '' },
        {
          ...(slides[2] ?? baseSlide),
          id: 'occasion-hero',
          image: '/images/hero/hero-third-reference.png',
          mobileImage: '',
        },
        {
          ...(slides[0]),
          id: 'new-arrivals-hero',
          image: '/images/hero/hero-fourth-reference.png',
          mobileImage: '',
        },
      ]
    : [];
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    if (displaySlides.length < 2) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % displaySlides.length);
    }, 7000);
    return () => window.clearInterval(timer);
  }, [displaySlides.length]);

  if (displaySlides.length === 0) return null;
  const slide = displaySlides[activeIndex] ?? displaySlides[0];
  const mobileImage = slide.mobileImage || slide.image;
  const mobileImageWidth = slide.mobileImage ? slide.mobileWidth : slide.desktopWidth;
  const mobileImageHeight = slide.mobileImage ? slide.mobileHeight : slide.desktopHeight;

  return (
    <section
      aria-label="Starry Jewellery"
      className="relative w-full bg-white px-0 pb-3 pt-0 sm:pb-3 md:pb-3 md:px-0"
    >
      <div className="relative overflow-hidden rounded-sm">
        <div className="relative">
          <HeroSlideImageFrame
            image={slide.image}
            mobileImage={mobileImage}
            alt="Model wearing layered gold necklaces"
            imagePosition={slide.imagePosition}
            mobileImagePosition={slide.mobileImagePosition}
            desktopWidth={slide.desktopWidth}
            desktopHeight={slide.desktopHeight}
            mobileWidth={mobileImageWidth}
            mobileHeight={mobileImageHeight}
            mode="banner"
            preload
          />
        </div>
        {activeIndex === 0 && (
          <div className="relative flex flex-col items-start px-4 py-5 text-left text-[#1A1A1A] sm:px-6 sm:py-6 md:absolute md:inset-0 md:flex md:justify-center md:px-[6%] md:py-0">
            <p className="font-sans text-[clamp(0.65rem,2.2vw,2.15rem)] font-normal uppercase tracking-[0.04em]">
              Shop the latest
            </p>
            <h1 className="mt-1 max-w-[46%] font-serif text-[clamp(1.35rem,5.4vw,6.5rem)] font-normal uppercase leading-[0.82] tracking-[-0.035em] md:mt-2 md:max-w-none">
              Festive edit
            </h1>
            <a
              href="/shop"
              className="mt-3 inline-flex h-7 min-w-[108px] items-center justify-center border border-[#222222] bg-white/20 px-3 font-sans text-[8px] font-semibold uppercase tracking-[0.06em] text-[#1A1A1A] transition-colors duration-300 hover:bg-[#222222] hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#222222] sm:mt-4 sm:h-9 sm:min-w-[130px] sm:px-4 sm:text-[10px] md:mt-10 md:h-[54px] md:min-w-[260px] md:px-6 md:text-[14px]"
            >
              Shop this collection
            </a>
          </div>
        )}
        {activeIndex === 1 && (
          <div className="relative px-5 py-5 text-left text-[#111111] md:absolute md:bottom-8 md:left-8 md:max-w-[360px] md:px-0 md:py-0">
            <h1 className="font-serif text-[clamp(1.35rem,4vw,2.2rem)] font-normal leading-[1.05] tracking-normal">
              Shop the Collection
            </h1>
            <p className="mt-2 max-w-[270px] font-serif text-[clamp(0.55rem,1.4vw,0.9rem)] font-normal leading-[1.45] tracking-normal text-[#111111]">
              Discover thoughtfully crafted jewelry designed to elevate everyday moments and mark
              life&apos;s most meaningful occasions.
            </p>
          </div>
        )}
        {activeIndex === 2 && (
          <div className="relative px-5 py-6 text-center text-[#1A1A1A] sm:px-7 md:absolute md:left-[2%] md:top-1/2 md:w-[46%] md:-translate-y-1/2 md:px-8 md:py-0 lg:px-12">
            <p className="font-script text-[clamp(1.35rem,3.2vw,3.6rem)] leading-[0.7]">
              New
            </p>
            <h1 className="font-serif text-[clamp(1.7rem,4.2vw,5.2rem)] leading-[0.82] tracking-[0.02em]">
              ARRIVALS
            </h1>
            <a
              href="/shop?filter=new"
              className="mt-3 inline-flex h-7 items-center justify-center font-sans text-[8px] font-medium uppercase tracking-[0.05em] sm:h-9 sm:text-[10px] md:mt-4 md:h-11 md:text-[14px]"
            >
              SHOP THE COLLECTION
            </a>
          </div>
        )}
        {displaySlides.length > 1 && (
          <div
            aria-label="Hero slide navigation"
            className="absolute bottom-3 left-1/2 z-20 flex -translate-x-1/2 items-center gap-2.5"
          >
            <button
              type="button"
              aria-label="Previous hero slide"
              onClick={() => setActiveIndex((current) => (current - 1 + displaySlides.length) % displaySlides.length)}
              className="flex h-7 w-7 items-center justify-center text-[#24211E]/80 drop-shadow-sm"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            {displaySlides.map((slide, index) => (
              <button
                key={slide.id}
                type="button"
                aria-label={`Go to hero slide ${index + 1}`}
                aria-current={activeIndex === index ? 'true' : undefined}
                onClick={() => setActiveIndex(index)}
                className={`h-2.5 w-2.5 rounded-full border transition-colors duration-200 ${
                  activeIndex === index
                    ? 'border-[#24211E] bg-[#24211E]'
                    : 'border-[#D5A5A8] bg-white'
                }`}
              />
            ))}
            <button
              type="button"
              aria-label="Next hero slide"
              onClick={() => setActiveIndex((current) => (current + 1) % displaySlides.length)}
              className="flex h-7 w-7 items-center justify-center text-[#24211E]/80 drop-shadow-sm"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        )}
      </div>

      <div
        role="region"
        aria-label="Store benefits"
        tabIndex={0}
        className="hero-trust-bar mt-3 flex h-[24px] w-full items-center justify-evenly gap-0 overflow-hidden bg-[#F7F5F0] px-1 text-[#171513] whitespace-nowrap sm:mt-3 sm:h-[28px] sm:px-3 lg:mt-3 lg:h-[44px] lg:px-5"
      >
        <span className="shrink-0 text-center font-sans text-[8px] font-normal leading-none sm:text-[10px] lg:text-[13px]">
          Ethically Sourced Materials
        </span>
        <span aria-hidden="true" className="shrink-0 px-1 text-[6px] leading-none text-black sm:px-2 sm:text-[8px] lg:text-[9px]">
          ★
        </span>
        <span className="shrink-0 text-center font-sans text-[8px] font-normal leading-none sm:text-[10px] lg:text-[13px]">
          Certified Fine Jewelry
        </span>
        <span aria-hidden="true" className="shrink-0 px-1 text-[6px] leading-none text-black sm:px-2 sm:text-[8px] lg:text-[9px]">
          ★
        </span>
        <span className="shrink-0 text-center font-sans text-[8px] font-normal leading-none sm:text-[10px] lg:text-[13px]">
          Free Worldwide Shipping
        </span>
        <span aria-hidden="true" className="shrink-0 px-1 text-[6px] leading-none text-black sm:px-2 sm:text-[8px] lg:text-[9px]">
          ★
        </span>
        <span className="shrink-0 text-center font-sans text-[8px] font-normal leading-none sm:text-[10px] lg:text-[13px]">
          Easy Returns &amp; Lifetime Care
        </span>
      </div>
    </section>
  );
}
