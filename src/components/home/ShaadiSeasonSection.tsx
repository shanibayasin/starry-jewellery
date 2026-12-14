'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, ChevronLeft, ChevronRight } from 'lucide-react';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import type { ShaadiSeasonSectionData } from '@/types/shaadiSeason';

export function ShaadiSeasonSection() {
  const [section, setSection] = useState<ShaadiSeasonSectionData | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [loadError, setLoadError] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [scrollProgress, setScrollProgress] = useState(0);
  const [canScrollPrev, setCanScrollPrev] = useState(false);
  const [canScrollNext, setCanScrollNext] = useState(false);
  const carouselRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{
    pointerId: number;
    startX: number;
    scrollLeft: number;
    moved: boolean;
  } | null>(null);
  const suppressClickRef = useRef(false);

  useEffect(() => {
    let active = true;
    void (async () => {
      try {
        const response = await fetch('/api/shaadi-season', { cache: 'no-store' });
        if (!response.ok) throw new Error('Shaadi Season content request failed.');
        const data = (await response.json()) as ShaadiSeasonSectionData;
        if (active) setSection(data);
      } catch (error) {
        console.error('Failed to load Shaadi Season content.', error);
        if (active) setLoadError(true);
      } finally {
        if (active) setLoaded(true);
      }
    })();
    return () => {
      active = false;
    };
  }, []);

  const updateScrollState = useCallback(() => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const maxScroll = Math.max(0, carousel.scrollWidth - carousel.clientWidth);
    const current = carousel.scrollLeft;
    setScrollProgress(maxScroll > 0 ? Math.min(1, Math.max(0, current / maxScroll)) : 0);
    setCanScrollPrev(current > 8);
    setCanScrollNext(maxScroll - current > 8);
  }, []);

  useEffect(() => {
    updateScrollState();
    window.addEventListener('resize', updateScrollState);
    return () => window.removeEventListener('resize', updateScrollState);
  }, [updateScrollState]);

  useEffect(() => {
    updateScrollState();
  }, [section, updateScrollState]);

  if (!loaded) return null;
  if (loadError) {
    return (
      <section
        aria-label="Shaadi Season"
        className="bg-[#FFF8F1] px-4 py-8 text-center text-sm text-[#8B3027]"
      >
        Wedding function collections are temporarily unavailable.
      </section>
    );
  }
  if (!section?.isEnabled || section.cards.length === 0) return null;

  const scrollByStep = (direction: -1 | 1) => {
    const carousel = carouselRef.current;
    if (!carousel) return;
    const stepSize = window.innerWidth >= 1024 ? 298 : 272;
    carousel.scrollBy({ left: direction * stepSize, behavior: 'smooth' });
  };

  const startDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (event.pointerType === 'touch' || event.button !== 0) return;
    dragRef.current = {
      pointerId: event.pointerId,
      startX: event.clientX,
      scrollLeft: event.currentTarget.scrollLeft,
      moved: false,
    };
    setIsDragging(true);
    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const moveDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    const delta = event.clientX - dragRef.current.startX;
    if (Math.abs(delta) > 6) dragRef.current.moved = true;
    if (dragRef.current.moved) {
      event.preventDefault();
      event.currentTarget.scrollLeft = dragRef.current.scrollLeft - delta;
    }
  };

  const finishDrag = (event: React.PointerEvent<HTMLDivElement>) => {
    if (!dragRef.current || dragRef.current.pointerId !== event.pointerId) return;
    setIsDragging(false);
    if (dragRef.current.moved) {
      suppressClickRef.current = true;
      window.setTimeout(() => {
        suppressClickRef.current = false;
      }, 0);
    }
    dragRef.current = null;
  };

  const titleSeparator = section.title.toLowerCase().lastIndexOf(' to ');
  const titleLead = titleSeparator >= 0 ? section.title.slice(0, titleSeparator) : section.title;
  const titleEnding = titleSeparator >= 0 ? section.title.slice(titleSeparator + 1) : '';

  return (
    <section
      id="shaadi-season"
      aria-labelledby="shaadi-season-heading"
      className="relative overflow-hidden bg-[#FFFDF9] pb-12 pt-12 sm:pb-14 sm:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[76%] bg-[#F7F1E5]"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-8">
        <div className="mb-8 flex flex-col justify-between gap-6 sm:mb-10 md:flex-row md:items-end">
          <div className="max-w-xl">
            <div className="mb-3 flex items-center gap-3">
              <span aria-hidden="true" className="h-px w-7 bg-[#9B7A3B]" />
              <span className="text-[10.5px] font-semibold uppercase tracking-[0.22em] text-[#8E6F36] sm:text-[11px]">
                Shaadi Season
              </span>
            </div>

            <h2
              id="shaadi-season-heading"
              className="font-serif text-[36px] font-normal leading-[1.06] tracking-[-0.015em] text-[#1F1B18] sm:text-[46px] lg:text-[52px]"
            >
              {titleSeparator >= 0 ? (
                <>
                  {titleLead}{' '}
                  <span className="bg-gradient-to-r from-[#8E692A] via-[#BA9249] to-[#8C672A] bg-clip-text pr-1 italic text-transparent">
                    {titleEnding}
                  </span>
                </>
              ) : (
                section.title
              )}
            </h2>

            {section.description && (
              <p className="mt-3 max-w-[42ch] text-[13.5px] leading-[1.6] text-[#5B4F46] sm:text-[14.5px]">
                {section.description}
              </p>
            )}
          </div>

          <div className="flex items-center gap-4 self-start pb-1 md:self-end">
            <div
              aria-hidden="true"
              className="relative h-[2px] w-32 overflow-visible rounded-full bg-[#DFD4C2] sm:w-44"
            >
              <div
                className="ease-luxury absolute left-0 top-0 h-full rounded-full bg-[#9B7A3B] transition-all duration-300"
                style={{ width: `${Math.max(16, scrollProgress * 100)}%` }}
              />
              <span
                className="ease-luxury absolute top-1/2 h-[5px] w-[5px] -translate-y-1/2 rounded-[1px] bg-[#9B7A3B] transition-all duration-300"
                style={{ left: `calc(${Math.max(0, Math.min(96, scrollProgress * 100))}% - 2px)` }}
              />
            </div>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => scrollByStep(-1)}
                disabled={!canScrollPrev}
                aria-label="Scroll Shaadi functions left"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4C7B4] bg-[#FFFDF9]/80 text-[#2A1D17] transition-all duration-200 hover:border-[#1F1B18] hover:bg-[#1F1B18] hover:text-[#FFF8F1] disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => scrollByStep(1)}
                disabled={!canScrollNext}
                aria-label="Scroll Shaadi functions right"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-[#D4C7B4] bg-[#FFFDF9]/80 text-[#2A1D17] transition-all duration-200 hover:border-[#1F1B18] hover:bg-[#1F1B18] hover:text-[#FFF8F1] disabled:pointer-events-none disabled:opacity-35"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="relative z-10 mx-auto max-w-[1380px]">
        <div
          ref={carouselRef}
          onScroll={updateScrollState}
          onPointerDown={startDrag}
          onPointerMove={moveDrag}
          onPointerUp={finishDrag}
          onPointerCancel={finishDrag}
          onClickCapture={(event) => {
            if (suppressClickRef.current) {
              event.preventDefault();
              event.stopPropagation();
              suppressClickRef.current = false;
            }
          }}
          className={`[scrollbar-width:none] flex select-none items-stretch gap-5 overflow-x-auto px-4 pb-2 [&::-webkit-scrollbar]:hidden sm:gap-6 sm:px-6 lg:px-8 ${
            isDragging ? 'cursor-grabbing' : 'cursor-grab snap-x snap-mandatory scroll-smooth'
          }`}
          role="region"
          aria-label="Wedding function collections"
        >
          {section.cards.map((card, index) => (
            <Link
              key={card.id}
              href={card.href}
              draggable={false}
              className="group flex w-[248px] shrink-0 snap-start flex-col focus:outline-none sm:w-[262px] lg:w-[268px] xl:w-[274px]"
            >
              {card.cardType === 'cta' ? (
                <div className="ease-luxury flex h-full min-h-[350px] flex-1 flex-col justify-between rounded-[28px] border border-[#D8C089]/75 bg-gradient-to-b from-[#F7F1E5] via-[#F7F1E5] to-[#FFFDF9] p-6 shadow-[0_14px_34px_-18px_rgba(31,27,24,0.22)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_22px_46px_-18px_rgba(31,27,24,0.32)] sm:p-7">
                  <div>
                    <h3 className="font-serif text-[29px] font-normal leading-[1.08] tracking-[-0.02em] text-[#1F1B18] sm:text-[32px]">
                      {card.title}
                    </h3>
                    <p className="mt-5 text-[14px] leading-[1.6] text-[#6B665E] sm:text-[15px]">
                      {card.subtitle}
                    </p>
                  </div>
                  <span className="flex min-h-[62px] w-full items-center justify-center rounded-full border border-[#D8C089]/60 bg-gradient-to-r from-[#073A2C] via-[#0E5942] to-[#073A2C] px-4 text-center text-[13px] font-semibold tracking-[0.16em] text-[#F5ECD9] shadow-[0_12px_24px_-10px_rgba(6,38,28,0.72)] transition-all duration-300 group-hover:brightness-110 sm:text-[14px]">
                    {card.buttonLabel}
                  </span>
                </div>
              ) : (
                <>
                  <div className="ease-luxury relative aspect-[1/1.02] overflow-hidden rounded-[16px] bg-[#EAE2D5] shadow-[0_14px_34px_-18px_rgba(31,27,24,0.28)] transition-all duration-500 group-hover:-translate-y-1 group-hover:shadow-[0_22px_46px_-18px_rgba(31,27,24,0.36)]">
                    <LuxuryImage
                      src={card.image}
                      alt={`${card.title} jewellery edit`}
                      className="h-full w-full object-cover transition-transform duration-700 ease-luxury group-hover:scale-[1.05]"
                    />
                    <div
                      aria-hidden="true"
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/15 via-transparent to-transparent opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    />

                    <span
                      aria-hidden="true"
                      className="absolute left-4 top-4 flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-br from-[#0F4D39] via-[#0B3B2B] to-[#06261C] font-serif text-[15px] font-medium tabular-nums text-[#F5ECD9] shadow-[0_6px_16px_rgba(6,38,28,0.38)] ring-1 ring-[#D8C089]/50 transition-transform duration-500 ease-luxury group-hover:scale-105"
                    >
                      {index + 1}
                    </span>
                  </div>

                  <div className="flex items-center justify-between gap-4 px-0.5 pt-5">
                    <div className="min-w-0">
                      <h3 className="font-serif text-[30px] font-normal leading-[1.08] tracking-[-0.015em] text-[#1F1B18] transition-colors duration-300 group-hover:text-[#7A2021] sm:text-[34px]">
                        {card.title}
                      </h3>
                      <p className="mt-1.5 line-clamp-1 text-[12.5px] leading-snug text-[#6B5D53] sm:text-[13px]">
                        {card.subtitle}
                      </p>
                    </div>

                    <span
                      aria-hidden="true"
                      className="ease-luxury flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-[#D4C8B8] text-[#2A1D17] transition-all duration-300 group-hover:border-[#1F1B18] group-hover:bg-[#1F1B18] group-hover:text-[#FFF8F1]"
                    >
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </>
              )}
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
