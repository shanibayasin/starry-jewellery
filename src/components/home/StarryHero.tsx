'use client';

import { HeroSlideImageFrame } from '@/components/home/HeroSlideImageFrame';
import type { HeroSlide } from '@/types/heroSlide';

export function StarryHero({ slides }: { slides: HeroSlide[] }) {
  const slide = slides[0];

  if (!slide) return null;
  const mobileImage = slide.mobileImage || slide.image;
  const mobileImageWidth = slide.mobileImage ? slide.mobileWidth : slide.desktopWidth;
  const mobileImageHeight = slide.mobileImage ? slide.mobileHeight : slide.desktopHeight;

  return (
    <section
      aria-label="Starry Jewellery"
      className="relative w-full bg-white px-1 pb-0 pt-0 md:px-1.5 md:pb-4 md:pt-0"
    >
      <div className="relative overflow-hidden rounded-sm">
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent md:from-black/55 md:via-black/10"
        />
        <div className="absolute inset-x-5 bottom-6 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)] md:inset-x-7 md:bottom-7">
          <h1 className="font-serif text-[clamp(1.8rem,8vw,2.2rem)] font-normal leading-[1.05] tracking-normal md:text-[clamp(1.2rem,2.4vw,1.65rem)] md:leading-tight">
            Shop the Collection
          </h1>
          <p className="mt-2 max-w-[95%] font-serif text-[clamp(0.9375rem,4vw,1rem)] font-normal leading-[1.45] md:mt-1 md:max-w-[270px] md:text-[clamp(0.75rem,1.15vw,0.9rem)] md:leading-[1.4]">
            Discover thoughtfully crafted jewelry designed to elevate everyday moments and mark
            life&apos;s most meaningful occasions.
          </p>
        </div>
      </div>

      <div
        role="region"
        aria-label="Store benefits"
        tabIndex={0}
        className="hero-trust-bar mt-0 grid w-full grid-cols-1 gap-y-2 bg-[#F7F5F0] px-2 py-2.5 text-[#171513] lg:flex lg:gap-3 lg:overflow-x-auto lg:overscroll-x-contain lg:scroll-smooth lg:whitespace-nowrap lg:px-5 lg:py-2.5 lg:justify-between"
      >
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-2 lg:contents">
          <span className="min-w-0 text-center font-serif text-[12px] font-normal leading-tight lg:shrink-0 lg:whitespace-nowrap lg:text-left lg:font-sans lg:text-[13px] lg:leading-none">
            Ethically Sourced Materials
          </span>
          <span aria-hidden="true" className="justify-self-center font-serif text-[9px] leading-none text-black lg:shrink-0 lg:font-sans lg:text-[9px]">
            ★
          </span>
          <span className="min-w-0 text-center font-serif text-[12px] font-normal leading-tight lg:shrink-0 lg:whitespace-nowrap lg:text-left lg:font-sans lg:text-[13px] lg:leading-none">
            Certified Fine Jewelry
          </span>
        </div>
        <span aria-hidden="true" className="hidden font-serif text-[9px] leading-none text-black lg:inline">
          ★
        </span>
        <div className="grid grid-cols-[minmax(0,1fr)_auto_minmax(0,1fr)] items-center gap-x-2 lg:contents">
          <span className="min-w-0 text-center font-serif text-[12px] font-normal leading-tight lg:shrink-0 lg:whitespace-nowrap lg:text-left lg:font-sans lg:text-[13px] lg:leading-none">
            Free Worldwide Shipping
          </span>
          <span aria-hidden="true" className="justify-self-center font-serif text-[9px] leading-none text-black lg:shrink-0 lg:font-sans lg:text-[9px]">
            ★
          </span>
          <span className="min-w-0 text-center font-serif text-[12px] font-normal leading-tight lg:shrink-0 lg:whitespace-nowrap lg:text-left lg:font-sans lg:text-[13px] lg:leading-none">
            Easy Returns & Lifetime Care
          </span>
        </div>
      </div>
    </section>
  );
}
