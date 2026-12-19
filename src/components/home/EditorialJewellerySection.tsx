'use client';

import Link from 'next/link';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

export function JewelleryStoreShowcase() {
  return (
    <section
      id="jewellery-store-showcase"
      aria-labelledby="jewellery-store-heading"
      className="relative overflow-hidden bg-[#F6F6F6] py-12 sm:py-16 md:py-20 lg:py-24"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[62.3%] hidden w-px bg-[#EDEDED] sm:block" />
      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 left-[84.6%] hidden w-px bg-[#EDEDED] sm:block" />
      <div className="relative z-10 mx-auto max-w-[1344px] px-5 sm:px-8 lg:px-12">
        <div className="grid grid-cols-1 items-center gap-10 sm:grid-cols-12 sm:gap-6 lg:gap-10">
          <div className="flex items-center justify-center sm:col-span-6 sm:justify-start">
            <div className="relative aspect-[584/428] w-full max-w-[584px]">
              <div className="group absolute left-0 top-0 h-full w-[61.64%] overflow-hidden bg-[#E7D8C9]">
                <LuxuryImage src="/images/exact_portrait.png" alt="Pakistani model wearing layered pearl kundan necklace and jhumkas" objectPosition="center center" loading="eager" className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.03]" />
              </div>
              <div className="group absolute left-[54.97%] top-[4.44%] z-10 h-[90.42%] w-[45.03%] overflow-hidden bg-white">
                <LuxuryImage src="/images/exact_pendant.png" alt="Macro gold floral crystal pendant on alternating beaded chain" objectPosition="center center" loading="eager" className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.04]" />
              </div>
            </div>
          </div>
          <div className="flex flex-col items-center text-center sm:col-span-6">
            <p className="font-serif text-[16px] font-normal leading-[1.2] tracking-[0.015em] text-[#A59178] sm:text-[17px] md:text-[20px] lg:text-[22px]">
              Timeless elegance
            </p>
            <div className="relative mt-4 inline-block sm:mt-5 lg:mt-[28px]">
              <h2 id="jewellery-store-heading" className="select-none text-center font-marcellus font-normal uppercase text-[#242321]">
                <span className="block text-[clamp(2.15rem,4.3vw,3.875rem)] leading-[1.02] tracking-[0.03em] whitespace-nowrap">JEWELLERY</span>
                <span className="mt-1 block text-[clamp(1.7rem,3.3vw,2.95rem)] leading-[1.08] tracking-[0.04em] sm:mt-[6px] whitespace-nowrap">STORE</span>
              </h2>
              <span aria-hidden="true" className="absolute bottom-[2px] right-0 hidden h-[clamp(24px,3.2vw,47px)] w-[1.5px] bg-[#BCA789] sm:block" />
            </div>
            <p className="mt-3 max-w-[495px] font-serif text-[13.5px] leading-[1.55] text-[#555553] sm:mt-4 sm:text-[13px] md:text-[14.5px] lg:mt-[18px] lg:text-[16px]">
              Handcrafted bridal heirlooms and everyday treasures for every moment.
              <br className="hidden lg:inline" /> Each piece pairs delicate pearl
              artistry with timeless Pakistani charm.
              <br className="hidden lg:inline" /> Designed to bring lasting grace to
              your celebrations.
            </p>
            <div className="mt-5 flex flex-wrap items-center justify-center gap-3 sm:mt-6 sm:gap-4 lg:mt-[28px]">
              <Link href="/shop" className="inline-flex h-[38px] min-w-[104px] items-center justify-center whitespace-nowrap rounded-none bg-[#2A2A2A] px-4 font-marcellus text-[10.5px] uppercase tracking-[0.06em] text-white transition-colors duration-200 hover:bg-[#141414] sm:h-[42px] sm:min-w-[114px] sm:px-[18px] sm:text-[11.5px]">SHOP NOW</Link>
              <Link href="/collections" className="inline-flex h-[38px] min-w-[108px] items-center justify-center whitespace-nowrap rounded-none border border-[#CECECE] bg-[#F6F6F6] px-4 font-marcellus text-[10.5px] uppercase tracking-[0.06em] text-[#222222] transition-colors duration-200 hover:border-[#2A2A2A] hover:bg-white sm:h-[42px] sm:min-w-[120px] sm:px-[18px] sm:text-[11.5px]">VIEW MORE</Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
