'use client';

import { Play } from 'lucide-react';
import { SafeImage } from './SafeImage';

interface JewelleryShowcaseBannerProps {
  onAction?: (label: string) => void;
}

const BRIDAL_HERO_FULL_SRC = '/assets/showcase/bridal-hero-full.png';
const BRIDAL_HERO_CLEAN_SRC = '/assets/showcase/bridal-hero.png';
const EVERYDAY_SRC = '/assets/showcase/everyday-essentials.png';
const FESTIVE_SRC = '/assets/showcase/festive-collection.png';
const HEIRLOOMS_SRC = '/assets/showcase/bridal-heirlooms.png';

const GOLD_LINE = '#b09f7d';
const TAPE_CLIP_PATH =
  'polygon(1.6% 0%, 98.4% 0%, 100% 9%, 98.4% 18%, 100% 27%, 98.4% 36%, 100% 45%, 98.4% 54%, 100% 63%, 98.4% 72%, 100% 81%, 98.4% 90%, 100% 100%, 1.6% 100%, 0% 91%, 1.6% 82%, 0% 73%, 1.6% 64%, 0% 55%, 1.6% 46%, 0% 37%, 1.6% 28%, 0% 19%, 1.6% 10%)';

function LeftGoldenFrame() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute -bottom-[18px] -left-[18px] top-[45.2%] w-[calc(57.3%+18px)] border-b-[1.5px] border-l-[1.5px] border-t-[1.5px] border-[#b09f7d] sm:-bottom-[22px] sm:-left-[24px] sm:w-[calc(57.3%+24px)] lg:-bottom-[24px] lg:-left-[26px] lg:w-[calc(57.3%+26px)]"
    >
      <span className="absolute bottom-0 right-0 h-[18px] w-[1.5px] bg-[#b09f7d] sm:h-[22px] lg:h-[24px]" />
    </div>
  );
}

function RightGoldenArch() {
  return (
    <svg
      viewBox="0 0 405 326"
      fill="none"
      preserveAspectRatio="none"
      aria-hidden="true"
      className="pointer-events-none absolute bottom-0 left-0 h-[108.3%] w-[106.86%] overflow-visible"
    >
      <path
        d="M 229 25 A 105 105 0 0 1 405 105 L 405 315 L 379 315"
        stroke={GOLD_LINE}
        strokeWidth="1.5"
        vectorEffect="non-scaling-stroke"
        strokeLinecap="square"
      />
    </svg>
  );
}

function HeritageTapeSticker({ className = '' }: { className?: string }) {
  return (
    <div
      className={`pointer-events-none absolute z-20 -rotate-[4.5deg] flex flex-col items-center justify-center bg-[#f5f1e4] px-2 text-center drop-shadow-[0_2px_4px_rgba(0,0,0,0.08)] lg:px-3 ${className}`}
      style={{ clipPath: TAPE_CLIP_PATH }}
    >
      <span className="whitespace-nowrap font-sans text-[8px] font-medium uppercase leading-[1.35] tracking-[0.03em] text-[#222222] md:text-[7px] lg:text-[9px] xl:text-[10.5px]">
        The Bridal Heritage Atelier
      </span>
      <span className="whitespace-nowrap font-sans text-[8px] font-medium uppercase leading-[1.35] tracking-[0.03em] text-[#222222] md:text-[7px] lg:text-[9px] xl:text-[10.5px]">
        • Bridal &amp; Festive
      </span>
    </div>
  );
}

export function JewelleryShowcaseBanner({ onAction }: JewelleryShowcaseBannerProps) {
  const handleAction = (label: string) => {
    if (onAction) {
      onAction(label);
      return;
    }
    window.location.assign(`/shop?search=${encodeURIComponent(label)}`);
  };

  return (
    <section
      id="jewellery-showcase"
      aria-label="Artificial Jewellery for Everyday, Festive & Bridal Style"
      className="w-full overflow-x-clip border-t border-[#efefef] bg-white"
    >
      <div className="hidden max-w-[1344px] px-10 py-16 md:block lg:px-16 lg:py-20">
        <div className="grid grid-cols-12 items-start gap-6 lg:gap-8">
          <div className="relative col-span-4">
            <LeftGoldenFrame />
            <div className="relative z-10 overflow-hidden bg-[#f7f7f7]">
              <SafeImage
                src={BRIDAL_HERO_FULL_SRC}
                alt="The Bridal Heritage Atelier — Bridal and Festive artificial jewellery portrait"
                fallbackLabel="Bridal Heritage Atelier"
                className="block aspect-[379/615] w-full object-cover object-top"
              />
            </div>
            <HeritageTapeSticker className="bottom-[3.2%] left-[40%] right-[-12%] h-[14%]" />
          </div>

          <div className="col-span-4 self-center px-2 text-center lg:px-3">
            <h2 className="text-balance font-serif text-[30px] font-normal leading-[1.16] text-[#222222] lg:text-[39px] xl:text-[42px]">
              Artificial Jewellery for Everyday, Festive &amp; Bridal Style
            </h2>
            <p className="mx-auto mt-4 max-w-[360px] text-[12.5px] leading-[1.68] text-[#3f3d38] lg:mt-5 lg:text-[14.5px]">
              Discover earrings, necklace sets, bangles, rings, bridal jewellery and more—designed
              for Pakistani style, with online shopping and retail locations across Pakistan.
              Explore{' '}
              <button
                type="button"
                onClick={() => handleAction('New Arrivals')}
                className="cursor-pointer font-normal text-[#222222] underline decoration-[#7c7565] underline-offset-4 transition-colors hover:text-[#b09f7d]"
              >
                New Arrivals
              </button>{' '}
              or browse our{' '}
              <button
                type="button"
                onClick={() => handleAction('Best Sellers')}
                className="cursor-pointer font-normal text-[#222222] underline decoration-[#7c7565] underline-offset-4 transition-colors hover:text-[#b09f7d]"
              >
                Best Sellers
              </button>
              .
            </p>
            <div className="mt-6 flex justify-center lg:mt-7">
              <button
                type="button"
                onClick={() => handleAction('Explore more jewellery styles')}
                className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 whitespace-nowrap rounded-full border border-[#a89878] bg-white px-6 text-[12.5px] font-medium text-[#222222] transition-all hover:bg-[#faf8f3] active:scale-[0.98] lg:px-7 lg:text-[13.5px]"
              >
                <Play className="h-3 w-3 fill-[#222222] text-[#222222]" />
                <span>Explore more jewellery styles</span>
              </button>
            </div>
          </div>

          <div className="col-span-4 space-y-5 lg:space-y-6">
            <div className="relative">
              <RightGoldenArch />
              <button
                type="button"
                onClick={() => handleAction('Everyday Essentials')}
                className="group relative z-10 block w-full cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c29958]"
              >
                <div className="aspect-[379/301] w-full overflow-hidden bg-[#f7f7f7]">
                  <SafeImage
                    src={EVERYDAY_SRC}
                    alt="Everyday Essentials — elegant everyday jewellery portrait"
                    fallbackLabel="Everyday Essentials"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
              </button>
              <button
                type="button"
                onClick={() => handleAction('Everyday Essentials')}
                className="mt-2.5 block w-full cursor-pointer text-center text-[11px] font-medium uppercase tracking-[0.06em] text-[#222222] transition-colors hover:text-[#b09f7d] lg:text-[12px]"
              >
                Everyday Essentials
              </button>
            </div>

            <div className="grid grid-cols-2 gap-4 lg:gap-[18px]">
              <button
                type="button"
                onClick={() => handleAction('Festive Collection')}
                className="group block w-full cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c29958]"
              >
                <div className="aspect-[180/235] w-full overflow-hidden bg-[#f7f7f7]">
                  <SafeImage
                    src={FESTIVE_SRC}
                    alt="Festive Collection — gold kundan choker necklace and jhumka earrings"
                    fallbackLabel="Festive Collection"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <span className="mt-2.5 block text-[10.5px] font-medium uppercase tracking-[0.04em] text-[#222222] transition-colors group-hover:text-[#b09f7d] lg:text-[11.5px]">
                  Festive Collection
                </span>
              </button>

              <button
                type="button"
                onClick={() => handleAction('Bridal Heirlooms')}
                className="group block w-full cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c29958]"
              >
                <div className="aspect-[180/235] w-full overflow-hidden bg-[#f7f7f7]">
                  <SafeImage
                    src={HEIRLOOMS_SRC}
                    alt="Bridal Heirlooms — floral polki diamond and gold pendant"
                    fallbackLabel="Bridal Heirlooms"
                    className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-[1.03]"
                  />
                </div>
                <span className="mt-2.5 block text-[10.5px] font-medium uppercase tracking-[0.04em] text-[#222222] transition-colors group-hover:text-[#b09f7d] lg:text-[11.5px]">
                  Bridal Heirlooms
                </span>
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto max-w-[460px] px-6 pb-12 pt-10 md:hidden">
        <div className="text-center">
          <h2 className="text-balance font-serif text-[28px] font-normal leading-[1.2] text-[#222222]">
            Artificial Jewellery for Everyday, Festive &amp; Bridal Style
          </h2>
          <p className="mt-3.5 text-[14px] leading-[1.65] text-[#4a4a4a]">
            Discover earrings, necklace sets, bangles, rings, bridal jewellery and more—designed
            for Pakistani style, with online shopping and retail locations across Pakistan.
            Explore{' '}
            <button
              type="button"
              onClick={() => handleAction('New Arrivals')}
              className="cursor-pointer font-medium text-[#222222] underline decoration-[#7c7565] underline-offset-4 transition-colors hover:text-[#b09f7d]"
            >
              New Arrivals
            </button>{' '}
            or browse our{' '}
            <button
              type="button"
              onClick={() => handleAction('Best Sellers')}
              className="cursor-pointer font-medium text-[#222222] underline decoration-[#7c7565] underline-offset-4 transition-colors hover:text-[#b09f7d]"
            >
              Best Sellers
            </button>
            .
          </p>
          <div className="mt-5 flex justify-center">
            <button
              type="button"
              onClick={() => handleAction('Explore more jewellery styles')}
              className="inline-flex min-h-[44px] cursor-pointer items-center justify-center gap-2 rounded-full border border-[#a89878] bg-white px-6 text-[13px] font-medium text-[#222222] transition-all hover:bg-[#faf8f3] active:scale-[0.98]"
            >
              <Play className="h-3 w-3 fill-[#222222] text-[#222222]" />
              <span>Explore more jewellery styles</span>
            </button>
          </div>
        </div>

        <div className="mb-10 mt-9 pl-2 pr-5">
          <div className="relative mx-auto w-full max-w-[300px]">
            <LeftGoldenFrame />
            <div className="relative z-10 overflow-hidden bg-[#f7f7f7]">
              <SafeImage
                src={BRIDAL_HERO_CLEAN_SRC}
                alt="The Bridal Heritage Atelier — Bridal and Festive artificial jewellery portrait"
                fallbackLabel="Bridal Heritage Atelier"
                className="block aspect-[378/500] w-full object-cover object-top"
              />
            </div>
            <HeritageTapeSticker className="bottom-[4%] left-[34%] right-[-10%] h-[50px]" />
          </div>
        </div>

        <div className="mt-10 space-y-5">
          <div className="pr-3 pt-4">
            <div className="relative">
              <RightGoldenArch />
              <button
                type="button"
                onClick={() => handleAction('Everyday Essentials')}
                className="group relative z-10 block w-full cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c29958]"
              >
                <div className="aspect-[379/301] w-full overflow-hidden bg-[#f7f7f7]">
                  <SafeImage
                    src={EVERYDAY_SRC}
                    alt="Everyday Essentials — elegant everyday jewellery portrait"
                    fallbackLabel="Everyday Essentials"
                    className="h-full w-full object-cover object-center transition-transform duration-300 group-active:scale-[1.02]"
                  />
                </div>
              </button>
            </div>
            <button
              type="button"
              onClick={() => handleAction('Everyday Essentials')}
              className="mt-2.5 inline-flex min-h-[28px] w-full cursor-pointer items-center justify-center text-[12px] font-medium uppercase tracking-[0.09em] text-[#242424] transition-colors hover:text-[#b09f7d]"
            >
              Everyday Essentials
            </button>
          </div>

          <div className="grid grid-cols-2 gap-3.5">
            <button
              type="button"
              onClick={() => handleAction('Festive Collection')}
              className="group block w-full cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c29958]"
            >
              <div className="aspect-[180/235] w-full overflow-hidden bg-[#f7f7f7]">
                <SafeImage
                  src={FESTIVE_SRC}
                  alt="Festive Collection — gold kundan choker necklace and jhumka earrings"
                  fallbackLabel="Festive Collection"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-active:scale-[1.02]"
                />
              </div>
              <span className="mt-2.5 inline-flex min-h-[28px] items-center justify-center text-[11px] font-medium uppercase leading-tight tracking-[0.07em] text-[#242424] transition-colors group-hover:text-[#b09f7d]">
                Festive Collection
              </span>
            </button>

            <button
              type="button"
              onClick={() => handleAction('Bridal Heirlooms')}
              className="group block w-full cursor-pointer text-center focus:outline-none focus-visible:ring-2 focus-visible:ring-[#c29958]"
            >
              <div className="aspect-[180/235] w-full overflow-hidden bg-[#f7f7f7]">
                <SafeImage
                  src={HEIRLOOMS_SRC}
                  alt="Bridal Heirlooms — floral polki diamond and gold pendant"
                  fallbackLabel="Bridal Heirlooms"
                  className="h-full w-full object-cover object-center transition-transform duration-300 group-active:scale-[1.02]"
                />
              </div>
              <span className="mt-2.5 inline-flex min-h-[28px] items-center justify-center text-[11px] font-medium uppercase leading-tight tracking-[0.07em] text-[#242424] transition-colors group-hover:text-[#b09f7d]">
                Bridal Heirlooms
              </span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
