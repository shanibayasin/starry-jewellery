'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { FaqAccordion } from '@/components/faq/FaqAccordion';
import { DEFAULT_FAQ_CONTENT } from '@/data/defaultFaq';
import type { FaqContent } from '@/types/faq';

export function HomeFaqSection() {
  const [faqContent, setFaqContent] = useState(DEFAULT_FAQ_CONTENT);
  const [loadError, setLoadError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;
    void fetch('/api/faq', { cache: 'no-store' })
      .then(async (response) => {
        const result = (await response.json()) as { faq?: FaqContent; error?: string };
        if (!response.ok || !result.faq) {
          throw new Error(result.error || 'FAQ content could not be refreshed.');
        }
        if (active) {
          setFaqContent(result.faq);
          setLoadError(null);
        }
      })
      .catch((error: unknown) => {
        if (active) {
          console.error('Failed to refresh homepage FAQ content.', error);
          setLoadError('The latest FAQ content could not be loaded. Please visit the Help Center.');
        }
      });

    return () => {
      active = false;
    };
  }, []);

  const questions = useMemo(() => {
    const activeCategoryIds = new Set(
      faqContent.categories.filter((category) => category.isActive).map((category) => category.id)
    );
    return faqContent.questions
      .filter((question) => question.isActive && activeCategoryIds.has(question.categoryId))
      .sort((left, right) => left.displayOrder - right.displayOrder)
      .slice(0, 10);
  }, [faqContent]);

  return (
    <section
      aria-labelledby="homepage-faq-heading"
      className="border-t border-[#E8DFC9] bg-[#FFFEFC]"
    >
      <div className="mx-auto grid w-[90%] max-w-[1600px] gap-8 py-12 sm:py-16 lg:grid-cols-[minmax(0,0.8fr)_minmax(0,1.4fr)] lg:gap-10 lg:py-20">
        <div>
          <h2
            id="homepage-faq-heading"
            className="font-sans text-[30px] font-normal tracking-[-0.035em] text-[#29251F] sm:text-[38px] lg:text-[40px]"
          >
            Frequently Asked Questions
          </h2>
          <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-[#746D63] sm:text-base">
            {faqContent.subtitle}
          </p>
          {loadError && (
            <p role="status" className="mt-4 max-w-sm text-xs leading-relaxed text-[#8A5E19]">
              {loadError}
            </p>
          )}
        </div>

        <div>
          <FaqAccordion questions={questions} showPermalinks={false} />
          <Link
            href="/faq"
            className="mt-6 inline-flex min-h-11 items-center rounded-full border border-[#9A7138]/40 px-5 text-sm font-semibold text-[#5A2E1B] transition-colors hover:bg-[#F4EBDD]"
          >
            View all FAQs
          </Link>
        </div>
      </div>
    </section>
  );
}
