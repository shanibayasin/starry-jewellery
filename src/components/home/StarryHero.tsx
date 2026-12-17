'use client';

import { HeroSlideImageFrame } from '@/components/home/HeroSlideImageFrame';
import type { HeroSlide } from '@/types/heroSlide';

export function StarryHero({ slides }: { slides: HeroSlide[] }) {
  const slide = slides[0];

  if (!slide) return null;

  return (
    <section
      aria-label="Starry Jewellery"
      className="relative w-full bg-[#FFF8F1] px-[18px] py-4 sm:px-5"
    >
      <HeroSlideImageFrame
        image={slide.image}
        alt="Starry Jewellery collection"
        imagePosition={slide.imagePosition}
        desktopWidth={slide.desktopWidth}
        desktopHeight={slide.desktopHeight}
        mobileWidth={slide.mobileWidth}
        mobileHeight={slide.mobileHeight}
        mode="banner"
        preload
      />
    </section>
  );
}
