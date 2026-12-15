'use client';

import React, { useState } from 'react';
import { ArrowRight, Check, ChevronLeft, ChevronRight, Mail, Star } from 'lucide-react';
import { IMAGES } from '@/data/catalog';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { isDisplayableReviewComment } from '@/lib/reviews';
import type { ReviewItem } from '@/types/store';

interface TestimonialsAndNewsletterProps {
  reviews: ReviewItem[];
}

export function TestimonialsAndNewsletter({ reviews }: TestimonialsAndNewsletterProps) {
  const { hydrated, homepageConfig } = useStorefrontCms();
  const [reviewIdx, setReviewIdx] = useState(0);
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const safeReviews = reviews.filter((review) => isDisplayableReviewComment(review.quote));
  const showTestimonials =
    (!hydrated || homepageConfig.showTestimonials) && safeReviews.length > 0;
  const showNewsletter = !hydrated || homepageConfig.showNewsletter;

  if (!showTestimonials && !showNewsletter) {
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

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail('');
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
            <div
              className={`${
                showNewsletter ? 'lg:col-span-5' : 'lg:col-span-12'
              } flex flex-col justify-between gap-4`}
            >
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

          {/* 9. Newsletter Subscription Column */}
          {showNewsletter && (
            <div
              className={`${
                showTestimonials ? 'lg:col-span-7' : 'lg:col-span-12'
              } relative rounded-xl overflow-hidden bg-[#F1DFD0] border border-[#E5CEB8] shadow-[0_6px_18px_-10px_rgba(59,33,23,0.14)] flex items-center`}
            >
              {/* Right-aligned Gift Box Background Accent */}
              <div className="hidden sm:block absolute inset-y-0 right-0 w-2/5 pointer-events-none">
                <LuxuryImage
                  src={IMAGES.banglesStack}
                  alt=""
                  className="w-full h-full object-cover opacity-90"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-r from-[#F1DFD0] via-[#F1DFD0]/70 to-transparent"
                />
              </div>

              <div className="relative z-10 w-full sm:w-[74%] p-6 sm:p-7 flex flex-col items-center sm:items-start text-center sm:text-left space-y-3">
                <div className="flex items-center gap-2.5 text-[#5A2E1B]">
                  <Mail className="w-6 h-6 stroke-[1.5]" />
                  <h2 className="font-serif text-[24px] sm:text-[26px] font-semibold text-[#3B2117]">
                    {homepageConfig.newsletterTitle || 'Subscribe to Our Newsletter'}
                  </h2>
                </div>

                <p className="text-xs sm:text-sm text-[#5A2E1B]/90">
                  {homepageConfig.newsletterSubtitle || 'Get exclusive offers, new arrivals & more!'}
                </p>

                {subscribed ? (
                  <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#FFF8F1] border border-[#D8B878] text-xs font-semibold text-[#3B2117]">
                    <Check className="w-4 h-4 text-[#5A2E1B]" />
                    <span>Thank you for subscribing to starry Jewels &amp; Accessories!</span>
                  </div>
                ) : (
                  <form
                    onSubmit={handleSubscribe}
                    className="w-full max-w-md flex items-center bg-[#FFFFFF] rounded-lg border border-[#E2CDB8] p-1 shadow-xs"
                  >
                    <input
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="Enter your email address"
                      aria-label="Email address for newsletter"
                      className="flex-1 min-w-0 h-9 px-3 text-xs sm:text-sm bg-transparent text-[#3B2117] placeholder:text-[#8E7161] focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="h-9 px-4 sm:px-5 rounded-md bg-[#5A2E1B] hover:bg-[#3B2117] text-[#FFF8F1] text-xs font-semibold inline-flex items-center gap-1.5 transition-colors whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <span>Subscribe</span>
                      <ArrowRight className="w-3.5 h-3.5 text-[#D8B878]" />
                    </button>
                  </form>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
