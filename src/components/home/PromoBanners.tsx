'use client';

import Link from 'next/link';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { IMAGES } from '@/data/catalog';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import type { AdminHomepageConfig } from '@/types/admin';
import type { SaleCampaign } from '@/types/saleCampaign';

const DEFAULT_BRIDAL_TITLE = 'For the moments that matter.';
const DEFAULT_BRIDAL_SUBTITLE =
  'From Nikkah to Walima, discover bridal sets and the details that bring your look together.';
const DEFAULT_BRIDAL_CTA = 'Explore bridal jewellery';

export function PromoBanners({
  saleCampaign,
  homepageConfig,
}: {
  saleCampaign: SaleCampaign | null;
  homepageConfig: AdminHomepageConfig;
}) {
  const [bridalPromo, salePromo] = homepageConfig.promoBanners;

  const showFirst = bridalPromo ? bridalPromo.active : true;
  const showSecond =
    Boolean(saleCampaign) &&
    (salePromo ? salePromo.active : true) &&
    homepageConfig.showSaleBanner;

  if (!showFirst && !showSecond) return null;

  const normalizedTitle = bridalPromo?.title?.trim().toLocaleLowerCase() ?? '';
  const isLegacyBridalCopy =
    !normalizedTitle ||
    normalizedTitle === 'bridal collection' ||
    normalizedTitle === 'style that speaks';
  const bridalTitle = isLegacyBridalCopy
    ? DEFAULT_BRIDAL_TITLE
    : bridalPromo.title;
  const normalizedSubtitle = bridalPromo?.subtitle?.trim().toLocaleLowerCase() ?? '';
  const bridalSubtitle =
    !normalizedSubtitle ||
    normalizedSubtitle === 'for your special day' ||
    normalizedSubtitle === 'your style, your story'
      ? DEFAULT_BRIDAL_SUBTITLE
      : bridalPromo.subtitle;
  const normalizedCtaLabel = bridalPromo?.ctaLabel?.trim().toLocaleLowerCase() ?? '';
  const bridalCtaLabel =
    !normalizedCtaLabel ||
    normalizedCtaLabel === 'explore now' ||
    normalizedCtaLabel === 'shop now'
      ? DEFAULT_BRIDAL_CTA
      : bridalPromo.ctaLabel;
  const normalizedCtaLink = bridalPromo?.ctaLink?.trim() ?? '';
  const bridalCtaHref =
    !normalizedCtaLink || normalizedCtaLink === '/shop'
      ? '/collections/bridal-atelier'
      : normalizedCtaLink;

  const bridalImage =
    (isLegacyBridalCopy ? '' : bridalPromo?.image) ||
    '/images/hero/occasion-edit-bride.png';

  return (
    <section
      aria-label="Bridal and Promotional Collections"
      className="bg-[#FFF8F1] py-8 lg:py-12"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        {showFirst && (
          <Link
            href={bridalCtaHref}
            prefetch={bridalCtaHref === '/collections/bridal-atelier'}
            className="group grid grid-cols-1 items-stretch overflow-hidden border border-[#EADBC8] bg-[#F7F1E6] transition-shadow duration-300 hover:shadow-[0_16px_34px_-12px_rgba(59,33,23,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B878] lg:grid-cols-2"
          >
            <div className="relative min-h-[380px] overflow-hidden bg-[#E8DFCE] sm:min-h-[480px] lg:min-h-[560px]">
              <LuxuryImage
                src={bridalImage}
                alt={bridalTitle}
                objectPosition="center center"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.03]"
              />
            </div>

            <div className="flex flex-col items-start justify-center bg-[#F7F1E6] px-7 py-11 sm:px-14 sm:py-16 lg:px-16 lg:py-20 xl:px-20">
              <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#8B622C]">
                THE OCCASION EDIT
              </p>

              <h2 className="mt-4 max-w-[13ch] text-balance font-sans text-[32px] font-normal leading-[1.08] tracking-[-0.025em] text-[#231A15] sm:text-[42px] lg:text-[46px]">
                {bridalTitle}
              </h2>

              <p className="mt-5 max-w-[40ch] text-sm leading-[1.6] text-[#5F4A3F] sm:text-[15px]">
                {bridalSubtitle}
              </p>

              <span className="mt-7 inline-flex shrink-0 items-center justify-center gap-3 whitespace-nowrap rounded-[3px] bg-[#2B221D] px-7 py-3.5 text-[13px] font-medium text-[#FFF8F1] transition-colors duration-200 group-hover:bg-[#4E2613]">
                <span>{bridalCtaLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-[#FFF8F1]/90" />
              </span>
            </div>
          </Link>
        )}

        {showSecond && saleCampaign && (
          <Link
            href={saleCampaign.buttonLink}
            prefetch={false}
            aria-label={`Shop sale campaign: ${saleCampaign.title}`}
            className={`${
              showFirst ? 'mt-6 lg:mt-8' : ''
            } group relative block h-[180px] overflow-hidden border border-[#E5CEB8] bg-[#F1DFD0] transition-shadow duration-300 hover:shadow-[0_16px_34px_-12px_rgba(59,33,23,0.3)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#D8B878] sm:h-[200px]`}
          >
            <div className="absolute inset-0">
              <LuxuryImage
                src={salePromo?.image || IMAGES.starryGiftBox}
                alt={saleCampaign.discountText}
                objectPosition="right center"
                className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-105"
              />
            </div>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-[#F1DFD0] via-[#F1DFD0]/92 to-transparent"
            />
            <div className="relative z-10 flex h-full flex-col items-start justify-center space-y-2 px-7 sm:px-12 lg:px-16">
              <h2 className="font-serif text-[30px] font-semibold leading-none text-[#3B2117] sm:text-[36px]">
                {saleCampaign.discountText}
              </h2>
              <p className="text-xs font-medium text-[#5A2E1B] sm:text-sm">
                {saleCampaign.title}
              </p>
              <span className="inline-flex items-center gap-1.5 whitespace-nowrap rounded-[3px] bg-[#5A2E1B] px-6 py-2.5 text-xs font-semibold text-[#FFF8F1] transition-colors group-hover:bg-[#3B2117]">
                <span>{saleCampaign.buttonText}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[#D8B878]" />
              </span>
            </div>
          </Link>
        )}
      </div>
    </section>
  );
}
