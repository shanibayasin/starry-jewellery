'use client';

import { Fragment } from 'react';
import { HeroSlideImageFrame } from '@/components/home/HeroSlideImageFrame';
import type { HeroSlide } from '@/types/heroSlide';

export function StarryHero({ slides }: { slides: HeroSlide[] }) {
  const slide = slides[0];

  if (!slide) return null;
  const isReferenceBackground = slide.image === '/images/home/hero-necklace-background.png';

  return (
    <section
      aria-label="Starry Jewellery"
      className="relative w-full bg-white px-1.5 pb-3 pt-0 sm:px-1.5 sm:pb-4 sm:pt-0"
    >
      <div className="relative overflow-hidden rounded-sm">
        <HeroSlideImageFrame
          image={slide.image}
          alt="Model wearing layered gold necklaces"
          imagePosition={slide.imagePosition}
          desktopWidth={slide.desktopWidth}
          desktopHeight={slide.desktopHeight}
          mobileWidth={isReferenceBackground ? slide.desktopWidth : slide.mobileWidth}
          mobileHeight={isReferenceBackground ? slide.desktopHeight : slide.mobileHeight}
          mode="banner"
          preload
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/55 via-black/10 to-transparent"
        />
        <div className="absolute inset-x-4 bottom-4 text-white drop-shadow-[0_1px_3px_rgba(0,0,0,0.35)] sm:inset-x-7 sm:bottom-7">
          <h1 className="font-serif text-[clamp(1.2rem,2.4vw,1.65rem)] font-normal leading-tight tracking-normal">
            Shop the Collection
          </h1>
          <p className="mt-1 max-w-[270px] font-serif text-[clamp(0.75rem,1.15vw,0.9rem)] font-normal leading-[1.4]">
            Discover thoughtfully crafted jewelry designed to elevate everyday moments and mark
            life&apos;s most meaningful occasions.
          </p>
        </div>
      </div>

      <div
        aria-label="Store benefits"
        className="hero-trust-bar mt-1.5 flex w-full items-center gap-3 overflow-x-auto whitespace-nowrap bg-[#F7F5F0] px-3 py-2 text-[#171513] sm:justify-between sm:gap-3 sm:px-5 sm:py-2.5"
      >
        {[
          'Ethically Sourced Materials',
          'Certified Fine Jewelry',
          'Free Worldwide Shipping',
          'Easy Returns & Lifetime Care',
        ].map((benefit, index) => (
          <Fragment key={benefit}>
            <span className="shrink-0 font-sans text-[10px] font-normal leading-none sm:text-[13px]">
              {benefit}
            </span>
            {index < 3 && (
              <span aria-hidden="true" className="shrink-0 font-sans text-[8px] leading-none sm:text-[9px]">
                ★
              </span>
            )}
          </Fragment>
        ))}
      </div>
    </section>
  );
}
