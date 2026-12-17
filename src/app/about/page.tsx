'use client';

import { IMAGES } from '@/data/catalog';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { Button } from '@/components/ui/Button';

export default function AboutPage() {
  const { settings } = useStorefrontCms();

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#F1DFD0]/65 border-b border-[#EAD8C6] py-14 lg:py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#5A2E1B]">
              The House of starry
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-semibold text-[#3B2117] leading-tight">
              Jewellery for Everyday Moments and Celebrations
            </h1>
            <p className="text-base text-[#7A5B4C] leading-relaxed">
              Starry Jewellery brings together designs for personal style, everyday wear, and
              special occasions. Product pages provide the current details and options for each
              piece so you can make an informed choice.
            </p>
          </div>
          <div className="lg:col-span-6 aspect-[16/10] rounded-2xl overflow-hidden border border-[#EAD8C6] bg-[#F1DFD0]">
            <LuxuryImage
              src={IMAGES.starryHeroBridal}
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
              A Considered Collection
            </h2>
            <p className="text-sm text-[#7A5B4C] leading-relaxed">
              Explore earrings, necklaces, rings, bracelets, and coordinated designs. Materials,
              finishes, and included pieces vary by product and are described on its listing.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#5A2E1B] uppercase tracking-widest">02. Lifestyle</p>
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
              Pieces for Different Occasions
            </h2>
            <p className="text-sm text-[#7A5B4C] leading-relaxed">
              Browse everyday styles, statement jewellery, and bridal designs. Availability and
              sizing options can change, so check the current product details before ordering.
            </p>
          </div>

          <div className="bg-[#FFFFFF] border border-[#EAD8C6] rounded-xl p-8 space-y-3">
            <p className="text-xs font-semibold text-[#5A2E1B] uppercase tracking-widest">03. Support</p>
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
              Helpful Product Details
            </h2>
            <p className="text-sm text-[#7A5B4C] leading-relaxed">
              Review product information, care guidance, and the delivery charge shown at
              checkout. Contact support if an important detail needs clarification.
            </p>
          </div>
        </div>

        <div className="bg-[#F1DFD0] border border-[#EAD8C6] rounded-2xl p-8 sm:p-12 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
          <div className="space-y-2 max-w-2xl">
            <h2 className="font-serif text-3xl font-semibold text-[#3B2117]">
              Find a Piece That Feels Like You
            </h2>
            <p className="text-sm text-[#5A2E1B]">
              Explore the current collection or visit our Help Center for ordering and care
              information.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button to="/shop" variant="primary">
              Explore the Shop
            </Button>
            <Button to="/our-story" variant="outline">
              Our Story
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
