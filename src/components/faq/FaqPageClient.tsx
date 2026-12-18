'use client';

import { ShoppingBag, ArrowUp } from 'lucide-react';
import { FaqAccordion } from '@/components/faq/FaqAccordion';
import type { FaqContent } from '@/types/faq';
import { useStore } from '@/context/StoreContext';

export function FaqPageClient({
  initialContent,
}: {
  initialContent: FaqContent;
}) {
  const { cartCount, setCartDrawerOpen } = useStore();
  const questions = initialContent.questions
    .filter((question) => question.isActive)
    .sort((left, right) => left.displayOrder - right.displayOrder);

  return (
    <main className="relative min-h-screen bg-[#FFFEFC] px-5 py-3 text-[#292929] sm:px-8 lg:px-10 lg:py-0">
      <button
        type="button"
        onClick={() => setCartDrawerOpen(true)}
        aria-label={`Cart (${cartCount} items)`}
        className="fixed right-4 top-4 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#2C2C2C] shadow-[0_8px_22px_rgba(0,0,0,0.10)] sm:right-[46px] sm:top-[58px] sm:h-[88px] sm:w-[88px]"
      >
        <ShoppingBag aria-hidden="true" className="h-7 w-7 stroke-[1.7]" />
        {cartCount > 0 && (
          <span className="absolute right-4 top-3 flex h-6 min-w-6 items-center justify-center rounded-full bg-[#A86B17] px-1.5 text-sm font-bold text-white">
            {cartCount}
          </span>
        )}
      </button>

      <div className="mx-auto grid max-w-[1398px] gap-8 lg:grid-cols-[500px_minmax(0,854px)] lg:gap-[34px]">
        <header className="lg:pt-[9px]">
          <h1 className="font-sans text-[36px] font-normal leading-tight tracking-[-0.035em] text-[#292929]">
            {initialContent.title}
          </h1>
          <p className="mt-[14px] text-[18px] leading-7 text-[#777777]">
            {initialContent.subtitle}
          </p>
        </header>
        <section aria-label="Frequently asked questions" className="min-w-0 lg:pt-[7px]">
          <FaqAccordion questions={questions} />
        </section>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Scroll to top"
        className="fixed bottom-5 left-5 z-40 flex h-16 w-16 items-center justify-center rounded-full bg-white text-[#242424] shadow-[0_8px_22px_rgba(0,0,0,0.10)] sm:bottom-7 sm:left-9 sm:h-[88px] sm:w-[88px]"
      >
        <ArrowUp aria-hidden="true" className="h-8 w-8 stroke-[1.8]" />
      </button>
    </main>
  );
}
