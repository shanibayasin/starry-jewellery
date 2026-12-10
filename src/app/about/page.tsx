'use client';

import { useMemo } from 'react';
import { IMAGES } from '@/data/catalog';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  const { contentPages, settings } = useStorefrontCms();

  const aboutPage = useMemo(
    () => contentPages.find((p) => p.slug === 'about-us' || p.id === 'pg-1'),
    [contentPages]
  );

  const shippingThreshold = settings.shipping.freeShippingThresholdPkr.toLocaleString('en-PK');

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#F1DFD0]/65 border-b border-[#EAD8C6] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5A2E1B]">
              The House of STARRY
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3B2117] leading-tight">
              {aboutPage?.status === 'Published'
                ? aboutPage.title
                : 'Timeless Pakistani Elegance Crafted for Every Detail'}
            </h1>
            <p className="text-base text-[#7A5B4C] leading-relaxed">
              {aboutPage?.status === 'Published' && aboutPage.body
                ? aboutPage.body
                : 'Founded in Lahore, STARRY Jewels & Accessories brings together delicate heritage craftsmanship and modern feminine silhouettes—curating pearl jhumkas, bridal stone necklaces, structured handbags, silk hair accessories, and signature fragrances.'}
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden border border-[#EAD8C6] bg-[#F1DFD0]">
            <LuxuryImage
              src={IMAGES.zarzaHeroBridal}
              alt={`${settings.general.storeName} Craftsmanship`}
            />
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 lg:py-20 space-y-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#5A2E1B] uppercase tracking-widest">01. Craft</p>
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
              Artisan Detailing
            </h2>
            <p className="text-sm text-[#7A5B4C] leading-relaxed">
              Every earring, choker, and bangle is finished with hand-strung pearl accents,
              faceted zircon stones, and anti-tarnish lacquer built for enduring lustre.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#5A2E1B] uppercase tracking-widest">02. Lifestyle</p>
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
              Jewelry, Bags &amp; Scents
            </h2>
            <p className="text-sm text-[#7A5B4C] leading-relaxed">
              From structured mocha handbags and satin hair bows to warm amber fragrances and
              ribboned gift boxes, STARRY completes your wardrobe for weddings and everyday poise.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#5A2E1B] uppercase tracking-widest">03. Delivery</p>
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
              Free Delivery Over Rs. {shippingThreshold}
            </h2>
            <p className="text-sm text-[#7A5B4C] leading-relaxed">
              Fast nationwide dispatch across Lahore, Karachi, Islamabad, and all Pakistani cities
              with Cash on Delivery, Visa, Mastercard, JazzCash, and Easypaisa.
            </p>
          </div>
        </div>

        <div className="bg-[#F1DFD0] border border-[#EAD8C6] rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-[#3B2117]">
              Shine Brighter. Always.
            </h2>
            <p className="text-sm text-[#5A2E1B]">
              Explore our newest seasonal arrivals or reach our styling concierge for bridal and
              gift recommendations.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/shop" variant="primary">
              Explore Collection
            </Button>
            <Button to="/contact" variant="outline">
              Contact Us
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
