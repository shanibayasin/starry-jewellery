'use client';

import type { CSSProperties } from 'react';
import Image from 'next/image';

type HeroSlideImageFrameProps = {
  image: string;
  alt: string;
  imagePosition?: string;
  desktopWidth: number;
  desktopHeight: number;
  mobileWidth: number;
  mobileHeight: number;
  mode?: 'responsive' | 'desktop' | 'mobile' | 'banner';
  preload?: boolean;
};

type HeroFrameStyle = CSSProperties & {
  '--hero-mobile-ratio': string;
  '--hero-desktop-ratio': string;
};

export function HeroSlideImageFrame({
  image,
  alt,
  imagePosition = 'center center',
  desktopWidth,
  desktopHeight,
  mobileWidth,
  mobileHeight,
  mode = 'responsive',
  preload = false,
}: HeroSlideImageFrameProps) {
  const frameStyle: HeroFrameStyle = {
    '--hero-mobile-ratio': `${mobileWidth} / ${mobileHeight}`,
    '--hero-desktop-ratio':
      mode === 'banner' ? '2.35 / 1' : `${desktopWidth} / ${desktopHeight}`,
  };
  const modeClass =
    mode === 'desktop' || mode === 'banner'
      ? ' hero-slide-frame--desktop'
      : mode === 'mobile'
        ? ' hero-slide-frame--mobile'
        : '';
  const radiusClass = mode === 'banner' ? 'rounded-sm' : 'rounded-[20px]';

  return (
    <div
      className={`hero-slide-frame${modeClass} relative w-full overflow-hidden ${radiusClass} bg-[#F1DFD0]`}
      style={frameStyle}
    >
      <Image
        src={image}
        alt={alt}
        fill
        sizes="(max-width: 639px) calc(100vw - 36px), (max-width: 1023px) calc(100vw - 40px), calc(100vw - 40px)"
        quality={100}
        preload={preload}
        className={mode === 'banner' ? 'object-cover' : 'object-contain'}
        style={{ objectPosition: imagePosition }}
      />
    </div>
  );
}
