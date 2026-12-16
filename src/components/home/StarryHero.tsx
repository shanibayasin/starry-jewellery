'use client';

import Image from 'next/image';
import type { HeroSlide } from '@/types/heroSlide';

export function StarryHero({ slides }: { slides: HeroSlide[] }) {
  const slide = slides[0];

  if (!slide) return null;

  return (
    <section
      aria-label="Starry Jewellery"
      className="relative w-full overflow-hidden bg-[#FFF8F1] px-[18px] py-4 sm:px-5"
    >
      <div className="relative aspect-[9/16] overflow-hidden rounded-[20px] bg-[#F1DFD0] sm:aspect-[4/3] lg:aspect-[5/2]">
        <Image
          src={slide.image}
          alt="Starry Jewellery collection"
          fill
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 100vw, 1920px"
          preload
          quality={100}
          className="object-cover"
          style={{
            objectPosition: slide.imagePosition || 'center center',
            transform: `scale(${(slide.imageScale || 100) / 100})`,
            transformOrigin: slide.imagePosition || 'center center',
          }}
        />
      </div>
    </section>
  );
}
