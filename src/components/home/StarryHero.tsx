'use client';

import type { AdminHomepageConfig } from '@/types/admin';

export function ZarzaHero({
  homepageConfigOverride: _homepageConfigOverride,
}: {
  homepageConfigOverride?: AdminHomepageConfig;
}) {
  return (
    <section
      aria-label="Featured Collection Hero"
      className="relative w-full overflow-hidden border-b border-[#B98B8E]/35 bg-[#C39295]"
    >
      <div className="relative w-full aspect-[16/11] max-h-[260px] overflow-hidden bg-[#C39295] sm:hidden">
        <img
          src="/assets/aistudio/image_6a3a7087.png"
          alt="Gold and freshwater pearl jewelry arranged on marble"
          loading="eager"
          className="h-full w-full object-cover object-left"
        />
      </div>

      <div className="relative mx-auto max-w-[1440px] overflow-hidden sm:aspect-[1344/756] sm:max-h-[680px] sm:flex sm:items-center sm:justify-end">
        <img
          src="/assets/aistudio/image_6a3a7087.png"
          alt="Gold and freshwater pearl jewelry arranged on marble"
          loading="eager"
          className="pointer-events-none hidden h-full w-full select-none object-cover object-left sm:absolute sm:inset-0 sm:block"
        />

        <div className="relative z-10 w-full px-5 pb-6 pt-2 sm:w-[49%] sm:bg-none sm:px-7 sm:py-8 md:px-10 md:py-10 lg:px-14 lg:py-12 xl:px-[64px]">
          <div className="animate-hero-fade-up mx-auto flex max-w-[500px] flex-col items-center text-center sm:mx-0 sm:items-start sm:text-left">
            <p className="font-serif text-[14px] font-normal leading-[1.2] tracking-[0.03em] text-[#141210] sm:text-[13px] md:text-[15px] lg:text-[18px]">
              Fine jewelry
            </p>
            <h1 className="mt-1 font-marcellus text-[clamp(1.55rem,6.8vw,2.05rem)] font-normal uppercase leading-[1.08] tracking-[0.03em] text-[#141210] sm:mt-1.5 sm:text-[clamp(1.85rem,3.6vw,3.3rem)] lg:mt-3">
              <span className="block sm:whitespace-nowrap">A LITTLE MORE</span>
              <span className="block sm:whitespace-nowrap">SPARKLE</span>
            </h1>
            <p className="mt-2 max-w-[330px] font-serif text-[13px] leading-[1.5] text-[#1C1815] sm:mt-2.5 sm:max-w-[430px] sm:text-[11.5px] md:text-[13px] lg:mt-4 lg:text-[15.5px]">
              Discover thoughtfully crafted jewelry designed to elevate everyday moments and
              mark life&apos;s most meaningful occasions.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
