'use client';

import { HeroSlideImageFrame } from '@/components/home/HeroSlideImageFrame';
import type { HeroSlide } from '@/types/heroSlide';

export function StarryHero({ slides }: { slides: HeroSlide[] }) {
  const baseSlide = slides[0];
  if (!baseSlide) return null;
  const slide = { ...baseSlide, image: '/images/hero/hero-bestsellers-text-reference.png', mobileImage: '' };
  const mobileImage = '';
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
            imagePosition={slide.imagePosition === 'center center' ? 'center center' : slide.imagePosition}
            mobileImagePosition="center center"
            desktopWidth={slide.desktopWidth}
            desktopHeight={slide.desktopHeight}
            mobileWidth={mobileImageWidth}
            mobileHeight={mobileImageHeight}
            mode="banner"
            preload
          />
        </div>
      </div>
    </section>
  );
}
