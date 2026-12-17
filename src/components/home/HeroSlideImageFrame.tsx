'use client';

import type { CSSProperties } from 'react';
import Image, { getImageProps } from 'next/image';

type HeroSlideImageFrameProps = {
  image: string;
  mobileImage?: string;
  alt: string;
  imagePosition?: string;
  mobileImagePosition?: string;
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
  '--hero-desktop-image-position': string;
  '--hero-mobile-image-position': string;
};

export function HeroSlideImageFrame({
  image,
  mobileImage,
  alt,
  imagePosition = 'center center',
  mobileImagePosition = 'center center',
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
      mode === 'banner' ? '2.28 / 1' : `${desktopWidth} / ${desktopHeight}`,
    '--hero-desktop-image-position': imagePosition,
    '--hero-mobile-image-position': mobileImagePosition,
  };
  const mobileImageProps = mobileImage
    ? getImageProps({
        src: mobileImage,
        alt,
        width: mobileWidth,
        height: mobileHeight,
        quality: 100,
        sizes: '(max-width: 767px) calc(100vw - 8px)',
      }).props
    : undefined;
  const modeClass =
    mode === 'desktop'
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
      <picture className="absolute inset-0">
        {mobileImageProps?.srcSet && (
          <source
            media="(max-width: 767px)"
            srcSet={mobileImageProps.srcSet}
            sizes={mobileImageProps.sizes}
          />
        )}
        <Image
          src={image}
          alt={alt}
          fill
          sizes="(max-width: 767px) calc(100vw - 8px), (max-width: 1023px) calc(100vw - 40px), calc(100vw - 40px)"
          quality={100}
          preload={preload && !mobileImage}
          loading={preload && mobileImage ? 'eager' : undefined}
          className={
            mode === 'banner'
              ? mobileImage
                ? 'hero-slide-banner-image object-cover'
                : 'hero-slide-banner-image object-contain sm:object-cover'
              : 'object-contain'
          }
          style={mode === 'banner' ? undefined : { objectPosition: imagePosition }}
        />
      </picture>
    </div>
  );
}
