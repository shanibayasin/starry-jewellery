'use client';

import React, { useState } from 'react';
import { ChevronLeft, ChevronRight, Star } from 'lucide-react';
import { IMAGES } from '@/data/catalog';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { isDisplayableReviewComment } from '@/lib/reviews';
import type { AdminHomepageConfig } from '@/types/admin';
import type { ReviewItem } from '@/types/store';

interface TestimonialsAndNewsletterProps {
  reviews: ReviewItem[];
  homepageConfig: AdminHomepageConfig;
}

export function TestimonialsAndNewsletter({
  reviews,
  homepageConfig,
}: TestimonialsAndNewsletterProps) {
  const [reviewIdx, setReviewIdx] = useState(0);

  const safeReviews = reviews.filter((review) => isDisplayableReviewComment(review.quote));
  const showTestimonials =
    homepageConfig.showTestimonials && safeReviews.length > 0;

  if (!showTestimonials) {
    return null;
  }

  const activeReview = safeReviews[reviewIdx % Math.max(1, safeReviews.length)];

  const handlePrevReview = () => {
    if (safeReviews.length === 0) return;
    setReviewIdx((prev) => (prev - 1 + safeReviews.length) % safeReviews.length);
  };

  const handleNextReview = () => {
    if (safeReviews.length === 0) return;
    setReviewIdx((prev) => (prev + 1) % safeReviews.length);
  };

  const initials = activeReview
    ? activeReview.customerName
        .split(' ')
        .map((part) => part[0])
        .join('')
        .slice(0, 2)
        .toUpperCase()
    : 'AK';

  return (
    <section
      id="customer-reviews"
      aria-label="Customer Reviews and Newsletter"
      className="py-10 lg:py-12 bg-[#FFF8F1]"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* 8. Customer Testimonials Column */}
          {showTestimonials && (
            <div className="lg:col-span-12 flex flex-col justify-between gap-4">
              <div className="flex items-center justify-between gap-3">
                <h2 className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#3B2117]">
                  {homepageConfig.testimonialsTitle || 'Our Happy Customers'}
                </h2>
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={handlePrevReview}
                    aria-label="Previous customer review"
                    className="w-7 h-7 rounded-full bg-[#F1DFD0] hover:bg-[#5A2E1B] text-[#3B2117] hover:text-[#FFF8F1] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronLeft className="w-4 h-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNextReview}
                    aria-label="Next customer review"
                    className="w-7 h-7 rounded-full bg-[#F1DFD0] hover:bg-[#5A2E1B] text-[#3B2117] hover:text-[#FFF8F1] flex items-center justify-center transition-colors cursor-pointer"
                  >
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {activeReview && (
                <article className="flex-1 bg-[#FFFDF9] border border-[#EAD8C6] rounded-xl p-5 shadow-[0_6px_18px_-10px_rgba(59,33,23,0.14)] flex items-center gap-4">
                  <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-gradient-to-br from-[#F1DFD0] to-[#D8B878]/55 border-2 border-[#D8B878]/60 flex items-center justify-center shrink-0 shadow-xs">
                    <span className="font-serif text-xl sm:text-2xl font-semibold text-[#5A2E1B]">
                      {initials}
                    </span>
                  </div>

                  <div className="min-w-0 space-y-2">
                    <div
                      className="flex items-center gap-1"
                      aria-label={`${activeReview.rating} out of 5 stars`}
                    >
                      {Array.from({ length: activeReview.rating }).map((_, idx) => (
                        <Star
                          key={idx}
                          className="w-4 h-4 fill-[#D8B878] text-[#D8B878]"
                        />
                      ))}
                    </div>

                    <p className="text-[13px] sm:text-sm text-[#3B2117] leading-relaxed">
                      &ldquo;{activeReview.quote}&rdquo;
                    </p>

                    <p className="text-xs font-medium text-[#7A5B4C]">
                      — {activeReview.customerName}{' '}
                      <span className="text-[#9E7F6F]">· {activeReview.city}</span>
                    </p>
                    <p className="text-xs text-[#9E7F6F]">
                      {activeReview.purchasedItem}
                    </p>
                  </div>
                </article>
              )}
            </div>
          )}

        </div>
      </div>
    </section>
  );
}
