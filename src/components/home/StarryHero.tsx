'use client';

import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';

export function ZarzaHero() {
  return (
    <section
      aria-labelledby="homepage-hero-heading"
      className="w-full"
    >
      <div className="relative isolate aspect-square min-h-[460px] w-full overflow-hidden bg-[#1A101B] text-[#F1D4B5] sm:aspect-[16/10] sm:min-h-0 lg:aspect-[2.5/1]">
        <Image
          src="/images/home/hero-dark-jewellery-background.png"
          alt=""
          aria-hidden="true"
          fill
          preload
          fetchPriority="high"
          quality={85}
          sizes="100vw"
          className="object-cover object-center"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-r from-[#170D18]/80 via-[#170D18]/10 to-[#170D18]/50"
        />

        <div className="absolute inset-0 z-20">
          <div className="absolute bottom-[6%] left-[5%] top-[7%] flex w-[55%] flex-col sm:bottom-[6%] sm:left-[4.5%] sm:top-[9%] sm:w-[34%] lg:top-[10%] lg:w-[31%]">
            <p className="font-sans text-[10px] font-medium uppercase tracking-[0.24em] sm:text-[clamp(10px,1vw,14px)]">
              Fine Jewelry
            </p>
            <h1
              id="homepage-hero-heading"
              className="mt-4 flex flex-col font-serif text-[clamp(2.1rem,9vw,4.8rem)] font-medium leading-[0.88] tracking-[-0.035em] text-[#F1D4B5] [text-shadow:0_2px_12px_rgba(0,0,0,0.24)] sm:mt-5 sm:text-[clamp(2.5rem,5vw,4.8rem)]"
            >
              <span>Timeless</span>
              <span>Beauty</span>
              <span>For Every</span>
              <span>Chapter</span>
            </h1>

            <div className="mt-auto border-t border-[#D8B878]/50 pt-3 sm:max-w-[190px] sm:pt-4">
              <p className="font-serif text-[clamp(2.5rem,7vw,4.25rem)] leading-none tracking-[-0.04em] sm:text-[clamp(3.5rem,5vw,5rem)]">
                500+
              </p>
              <p className="mt-1 font-sans text-[9px] font-medium uppercase tracking-[0.04em] sm:text-[13px]">
                Exquisite Designs
              </p>
            </div>
          </div>

          <Link
            href="/collections"
            prefetch={false}
            className="absolute left-[79%] top-[47%] z-30 flex h-[82px] w-[82px] -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-[#DDBB78] text-center text-[#251821] shadow-[0_8px_24px_rgba(0,0,0,0.25)] transition-transform hover:scale-105 sm:left-[66%] sm:h-[112px] sm:w-[112px] lg:h-[132px] lg:w-[132px]"
          >
            <ArrowUpRight className="mb-1 h-4 w-4 sm:h-5 sm:w-5" />
            <span className="font-sans text-[8px] font-medium uppercase leading-tight sm:text-[10px]">
              Explore
              <br />
              Collection
            </span>
          </Link>

          <div className="absolute bottom-[6%] right-[4.5%] z-20 w-[39%] sm:bottom-[9%] sm:w-[23%] lg:right-[5%] lg:w-[19%]">
            <div className="relative mb-3 h-12 w-12 overflow-hidden rounded-[4px] border border-[#D8B878]/35 bg-[#231722]/70 sm:mb-4 sm:h-[70px] sm:w-[70px] lg:h-[80px] lg:w-[80px]">
              <Image
                src="/images/exact_pendant.png"
                alt="Gold floral pendant necklace with crystal stones"
                fill
                quality={80}
                sizes="(max-width: 639px) 48px, 80px"
                className="object-cover"
              />
            </div>
            <p className="max-w-[24ch] font-sans text-[9px] font-medium uppercase leading-[1.35] tracking-[0.015em] text-[#F1D4B5] sm:text-[11px] lg:text-[13px]">
              Discover exquisite jewelry designed to celebrate life&apos;s most
              meaningful moments.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
