'use client';

import { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Search, X } from 'lucide-react';
import { FaqAccordion } from '@/components/faq/FaqAccordion';
import type { FaqContent } from '@/types/faq';

export function FaqPageClient({
  initialContent,
  dataWarning,
}: {
  initialContent: FaqContent;
  dataWarning?: string;
}) {
  const [query, setQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState('all');

  const activeCategories = useMemo(
    () =>
      initialContent.categories
        .filter((category) => category.isActive)
        .sort((left, right) => left.displayOrder - right.displayOrder),
    [initialContent.categories]
  );
  const activeQuestions = useMemo(() => {
    const categoryIds = new Set(activeCategories.map((category) => category.id));
    const categoryOrder = new Map(
      activeCategories.map((category) => [category.id, category.displayOrder])
    );
    return initialContent.questions
      .filter((question) => question.isActive && categoryIds.has(question.categoryId))
      .sort((left, right) => {
        const categoryPosition =
          (categoryOrder.get(left.categoryId) ?? Number.MAX_SAFE_INTEGER) -
          (categoryOrder.get(right.categoryId) ?? Number.MAX_SAFE_INTEGER);
        return categoryPosition || left.displayOrder - right.displayOrder;
      });
  }, [activeCategories, initialContent.questions]);

  const categoryCounts = useMemo(
    () =>
      new Map(
        activeCategories.map((category) => [
          category.id,
          activeQuestions.filter((question) => question.categoryId === category.id).length,
        ])
      ),
    [activeCategories, activeQuestions]
  );

  const filteredQuestions = useMemo(() => {
    const normalizedQuery = query.trim().toLocaleLowerCase();
    return activeQuestions.filter((question) => {
      if (selectedCategory !== 'all' && question.categoryId !== selectedCategory) return false;
      if (!normalizedQuery) return true;
      const categoryName =
        activeCategories.find((category) => category.id === question.categoryId)?.name ?? '';
      return `${question.question} ${question.answer} ${categoryName}`
        .toLocaleLowerCase()
        .includes(normalizedQuery);
    });
  }, [activeCategories, activeQuestions, query, selectedCategory]);

  const hasFilters = query.trim().length > 0 || selectedCategory !== 'all';
  const clearFilters = () => {
    setQuery('');
    setSelectedCategory('all');
  };

  return (
    <main className="min-h-screen bg-[#FFFEFC] text-[#3B2117]">
      <header className="border-b border-[#E8DFC9] bg-gradient-to-b from-[#F9F0E6] to-[#FFFEFC]">
        <div className="mx-auto max-w-[1180px] px-5 pb-10 pt-7 sm:px-8 sm:pb-14 sm:pt-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#766C5E]">
            <Link href="/" className="transition-colors hover:text-[#5A2E1B]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/help" className="transition-colors hover:text-[#5A2E1B]">Help Center</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#5A2E1B]">FAQs</span>
          </nav>

          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">
            Starry Jewellery Help Center
          </p>
          <h1 className="mt-3 max-w-3xl font-serif text-4xl font-medium leading-tight tracking-[-0.025em] text-[#30231B] sm:text-5xl lg:text-[56px]">
            {initialContent.title}
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#746D63] sm:text-base">
            <Link
              href="/shop"
              className="font-semibold text-[#59412A] underline decoration-[#B58A4D] underline-offset-2 hover:text-[#3B2117]"
            >
              {initialContent.subtitle}
            </Link>
          </p>

          {dataWarning && (
            <p
              role="status"
              className="mt-5 max-w-2xl rounded-xl border border-[#D8B878]/55 bg-[#FBF4E6] px-4 py-3 text-sm leading-6 text-[#6A4D21]"
            >
              {dataWarning}
            </p>
          )}

          <label className="mt-8 flex min-h-14 max-w-2xl items-center gap-3 rounded-xl border border-[#E3D8C8] bg-white px-4 shadow-[0_12px_36px_-28px_rgba(59,33,23,0.38)] focus-within:border-[#A77D3F]">
            <Search aria-hidden="true" className="h-5 w-5 shrink-0 text-[#9A7138]" />
            <span className="sr-only">Search frequently asked questions</span>
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions, orders, delivery..."
              className="h-full min-w-0 flex-1 bg-transparent text-sm text-[#30231B] outline-none placeholder:text-[#9A9186]"
            />
            {query && (
              <button
                type="button"
                onClick={() => setQuery('')}
                aria-label="Clear search"
                className="rounded-full p-1.5 text-[#8A7B68] transition-colors hover:bg-[#F4EBDD]"
              >
                <X aria-hidden="true" className="h-4 w-4" />
              </button>
            )}
          </label>
        </div>
      </header>

      <div className="mx-auto grid max-w-[1440px] gap-8 px-5 py-9 sm:px-8 sm:py-12 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-14 lg:px-10">
        <aside aria-label="FAQ categories" className="min-w-0 lg:sticky lg:top-24 lg:self-start">
          <h2 className="mb-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#8B7860]">
            Browse by topic
          </h2>
          <div className="flex max-w-full gap-2 overflow-x-auto pb-2 lg:flex-col lg:overflow-visible">
            <button
              type="button"
              aria-pressed={selectedCategory === 'all'}
              onClick={() => setSelectedCategory('all')}
              className={`shrink-0 rounded-full px-4 py-2.5 text-left text-sm transition-colors lg:rounded-lg ${
                selectedCategory === 'all'
                  ? 'bg-[#5A2E1B] font-semibold text-[#FFF8F1]'
                  : 'border border-[#E8DFC9] bg-white text-[#5E5143] hover:border-[#C8A56E]'
              }`}
            >
              All questions <span className="ml-1 opacity-70">({activeQuestions.length})</span>
            </button>
            {activeCategories.map((category) => {
              const count = categoryCounts.get(category.id) ?? 0;
              if (!count) return null;
              const selected = selectedCategory === category.id;
              return (
                <button
                  key={category.id}
                  type="button"
                  aria-pressed={selected}
                  onClick={() => setSelectedCategory(category.id)}
                  className={`shrink-0 rounded-full px-4 py-2.5 text-left text-sm transition-colors lg:rounded-lg ${
                    selected
                      ? 'bg-[#5A2E1B] font-semibold text-[#FFF8F1]'
                      : 'border border-[#E8DFC9] bg-white text-[#5E5143] hover:border-[#C8A56E]'
                  }`}
                >
                  {category.name}
                  <span className="ml-1 opacity-70">({count})</span>
                </button>
              );
            })}
          </div>
        </aside>

        <section aria-label="Frequently asked questions" className="min-w-0">
          <div className="mb-4 flex min-h-8 flex-wrap items-center justify-between gap-3">
            <p aria-live="polite" className="text-sm text-[#746D63]">
              {filteredQuestions.length} {filteredQuestions.length === 1 ? 'answer' : 'answers'}
            </p>
            {hasFilters && (
              <button
                type="button"
                onClick={clearFilters}
                className="text-sm font-semibold text-[#80581E] underline decoration-[#D8B878] underline-offset-4 hover:text-[#3B2117]"
              >
                Clear all filters
              </button>
            )}
          </div>

          {filteredQuestions.length > 0 ? (
            <FaqAccordion questions={filteredQuestions} />
          ) : (
            <div className="rounded-2xl border border-[#E8DFC9] bg-white px-6 py-12 text-center">
              <h2 className="font-serif text-2xl text-[#30231B]">No answers found</h2>
              <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-[#746D63]">
                Try another search or clear the selected topic. If you still need help, our support
                team can guide you.
              </p>
              <div className="mt-5 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={clearFilters}
                  className="inline-flex min-h-11 items-center rounded-full border border-[#D8C9B6] px-5 text-sm font-semibold text-[#5A2E1B] transition-colors hover:bg-[#F7F1E8]"
                >
                  Clear filters
                </button>
                <Link
                  href="/contact"
                  className="inline-flex min-h-11 items-center gap-2 rounded-full bg-[#5A2E1B] px-5 text-sm font-semibold text-[#FFF8F1] transition-colors hover:bg-[#3B2117]"
                >
                  Contact Support <ArrowRight aria-hidden="true" className="h-4 w-4" />
                </Link>
              </div>
            </div>
          )}
        </section>
      </div>

      <section className="border-t border-[#E8DFC9] bg-[#F9F3E9]">
        <div className="mx-auto flex max-w-[1180px] flex-col items-start justify-between gap-5 px-5 py-10 sm:flex-row sm:items-center sm:px-8 sm:py-12">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#9A7138]">
              Personal assistance
            </p>
            <h2 className="mt-2 font-serif text-2xl font-medium text-[#30231B]">
              Still need a hand?
            </h2>
            <p className="mt-2 text-sm leading-6 text-[#746D63]">
              Contact our team and include your order number if you are asking about a purchase.
            </p>
          </div>
          <Link
            href="/contact"
            className="inline-flex min-h-12 items-center gap-2 rounded-full bg-[#5A2E1B] px-6 text-sm font-semibold text-[#FFF8F1] transition-colors hover:bg-[#3B2117]"
          >
            Contact Support <ArrowRight aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </section>
    </main>
  );
}
