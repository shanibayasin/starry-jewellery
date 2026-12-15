'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { getCollectionHref } from '@/lib/collectionRoutes';
import type { StoreCollection } from '@/services/collectionService';

interface CollectionResponse {
  collections: StoreCollection[];
  source: 'mongodb' | 'static';
  error?: string;
}

export function WeddingOccasionsSlider() {
  const [collections, setCollections] = useState<StoreCollection[]>([]);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const trackRef = useRef<HTMLDivElement>(null);

  const updateScrollState = useCallback(() => {
    const track = trackRef.current;
    if (!track) return;
    setCanScrollPrev(track.scrollLeft > 8);
    setCanScrollNext(track.scrollWidth - track.clientWidth - track.scrollLeft > 8);
  }, []);

  const loadCollections = useCallback(async () => {
    try {
      const response = await fetch('/api/collections?kind=wedding', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      const data = (await response.json()) as CollectionResponse;
      if (!response.ok) {
        throw new Error(data.error || `Wedding collections request failed with HTTP ${response.status}.`);
      }
      if (data.source !== 'mongodb' || !Array.isArray(data.collections)) {
        throw new Error('Wedding occasions are not connected to the MongoDB catalog.');
      }
      setCollections(data.collections.filter((collection) => collection.isActive));
      setLoadError(null);
    } catch (error) {
      console.error('Failed to load wedding occasions from MongoDB.', error);
      setLoadError(
        error instanceof Error ? error.message : 'Wedding occasions could not be loaded.'
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadCollections();
    window.addEventListener('focus', loadCollections);
    window.addEventListener('pageshow', loadCollections);
    return () => {
      window.removeEventListener('focus', loadCollections);
      window.removeEventListener('pageshow', loadCollections);
    };
  }, [loadCollections]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [collections, updateScrollState]);

  const scroll = (direction: -1 | 1) => {
    const track = trackRef.current;
    if (!track) return;
    const firstCard = track.querySelector<HTMLElement>('[data-occasion-card]');
    const distance = firstCard ? firstCard.offsetWidth + 20 : track.clientWidth * 0.8;
    track.scrollBy({ left: direction * distance, behavior: 'smooth' });
  };

  return (
    <section
      aria-labelledby="wedding-occasions-heading"
      className="relative overflow-hidden bg-[#F7F1E5] py-12 sm:py-16"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col gap-5 sm:mb-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-2xl">
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-8 bg-[#9B7A3B]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#8E6F36]">
                Pakistani Wedding Season
              </span>
            </div>
            <h2
              id="wedding-occasions-heading"
              className="font-serif text-[36px] font-normal leading-tight tracking-[-0.02em] text-[#241B16] sm:text-[46px]"
            >
              From Dholki to Walima
            </h2>
            <p className="mt-3 max-w-xl text-sm leading-6 text-[#67574B] sm:text-[15px]">
              Ready-made jewellery collections for every celebration of your wedding.
            </p>
          </div>

          <div className="flex items-center gap-2 self-end">
            <button
              type="button"
              onClick={() => scroll(-1)}
              disabled={!canScrollPrev}
              aria-label="Scroll wedding occasions left"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4C7B4] bg-[#FFFDF9] text-[#33251C] transition-colors hover:border-[#33251C] hover:bg-[#33251C] hover:text-white disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={() => scroll(1)}
              disabled={!canScrollNext}
              aria-label="Scroll wedding occasions right"
              className="flex h-10 w-10 items-center justify-center rounded-full border border-[#D4C7B4] bg-[#FFFDF9] text-[#33251C] transition-colors hover:border-[#33251C] hover:bg-[#33251C] hover:text-white disabled:pointer-events-none disabled:opacity-35"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex gap-5 overflow-hidden" aria-label="Loading wedding occasions">
            {Array.from({ length: 4 }, (_, index) => (
              <div
                key={index}
                className="h-[390px] w-[270px] shrink-0 animate-pulse rounded-2xl bg-white/70"
              />
            ))}
          </div>
        ) : loadError ? (
          <p role="alert" className="rounded-xl border border-[#E5D8C6] bg-white/80 p-6 text-sm text-[#8B3027]">
            Wedding occasions could not be loaded. {loadError}
          </p>
        ) : collections.length === 0 ? (
          <p className="rounded-xl border border-[#E5D8C6] bg-white/80 p-6 text-sm text-[#67574B]">
            Wedding occasion collections are being prepared.
          </p>
        ) : (
          <div
            ref={trackRef}
            onScroll={updateScrollState}
            role="region"
            aria-label="Wedding occasion collections"
            className="flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-smooth pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden sm:gap-6"
          >
            {collections.map((collection) => (
              <Link
                key={collection.id}
                href={getCollectionHref(collection.slug)}
                data-occasion-card
                className="group w-[78vw] max-w-[310px] shrink-0 snap-start focus:outline-none focus-visible:ring-2 focus-visible:ring-[#9B7A3B] sm:w-[290px] lg:w-[300px]"
              >
                <div className="relative aspect-[4/4.6] overflow-hidden rounded-[20px] bg-[#EAE2D5] shadow-[0_14px_34px_-18px_rgba(31,27,24,0.28)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_22px_46px_-18px_rgba(31,27,24,0.35)]">
                  <LuxuryImage
                    src={collection.image}
                    alt={`${collection.name} jewellery`}
                    className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.05]"
                  />
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/25 via-transparent to-transparent opacity-70 transition-opacity duration-300 group-hover:opacity-100"
                  />
                  <span
                    aria-hidden="true"
                    className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full border border-[#D8C089]/65 bg-[#3B2117]/80 font-serif text-sm text-[#F8EBD2] shadow-md"
                  >
                    {String(collection.displayOrder).padStart(2, '0')}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-4 px-1 pt-4">
                  <div className="min-w-0">
                    <h3 className="truncate font-serif text-[25px] leading-tight text-[#241B16] transition-colors group-hover:text-[#7A2021] sm:text-[28px]">
                      {collection.name}
                    </h3>
                    <p className="mt-1.5 line-clamp-2 text-[12px] leading-5 text-[#67574B]">
                      {collection.subtitle || collection.description}
                    </p>
                  </div>
                  <span
                    aria-hidden="true"
                    className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4C7B4] text-[#33251C] transition-all duration-300 group-hover:border-[#33251C] group-hover:bg-[#33251C] group-hover:text-[#FFF8F1]"
                  >
                    <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
