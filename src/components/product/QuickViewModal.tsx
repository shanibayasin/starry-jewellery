'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Heart, ShoppingBag, Star, X, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPkr, getDiscountPercent } from '@/data/catalog';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

export function QuickViewModal() {
  const {
    quickViewProduct,
    setQuickViewProduct,
    addToCart,
    toggleWishlist,
    isWishlisted,
  } = useStore();

  const [selectedPurity, setSelectedPurity] = useState('');
  const [selectedSize, setSelectedSize] = useState('');

  useEffect(() => {
    if (quickViewProduct) {
      setSelectedPurity(quickViewProduct.purityOptions[0] ?? '22K Yellow Gold');
      setSelectedSize(quickViewProduct.sizeOptions[0] ?? 'Standard');
    }
  }, [quickViewProduct]);

  if (!quickViewProduct) return null;

  const wishlisted = isWishlisted(quickViewProduct.id);
  const discount = getDiscountPercent(quickViewProduct.pricePkr, quickViewProduct.oldPricePkr);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Quick view: ${quickViewProduct.name}`}
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-[#171411]/60 backdrop-blur-xs"
      onClick={() => setQuickViewProduct(null)}
    >
      <div
        className="relative w-full max-w-3xl bg-[#FFF8F1] border border-[#EAD8C6] rounded-2xl shadow-2xl overflow-hidden grid grid-cols-1 md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={() => setQuickViewProduct(null)}
          aria-label="Close quick view"
          className="absolute top-3 right-3 z-10 w-10 h-10 rounded-full bg-[#FFFFFF]/90 text-[#3B2117] hover:bg-[#5A2E1B] hover:text-[#FFF8F1] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="aspect-[4/3] md:aspect-auto md:h-full bg-[#F1DFD0]">
          <LuxuryImage
            src={quickViewProduct.image}
            alt={quickViewProduct.name}
            objectPosition={quickViewProduct.imagePosition ?? 'center center'}
          />
        </div>

        <div className="p-6 sm:p-8 flex flex-col justify-between gap-5">
          <div className="space-y-3">
            <div className="flex items-center gap-2 text-xs text-[#7A5B4C]">
              <span>{quickViewProduct.categoryLabel}</span>
              <span aria-hidden="true">·</span>
              <span className="inline-flex items-center gap-1 text-[#3B2117] font-medium tabular-nums">
                <Star className="w-3.5 h-3.5 fill-[#D8B878] text-[#D8B878]" />
                {quickViewProduct.rating.toFixed(1)} ({quickViewProduct.reviewCount} reviews)
              </span>
            </div>

            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3B2117] leading-tight">
              {quickViewProduct.name}
            </h2>

            <div className="flex items-baseline gap-3">
              <span className="text-xl font-bold text-[#3B2117] tabular-nums">
                {formatPkr(quickViewProduct.pricePkr)}
              </span>
              {quickViewProduct.oldPricePkr && (
                <span className="text-sm text-[#8C6D5D] line-through tabular-nums">
                  {formatPkr(quickViewProduct.oldPricePkr)}
                </span>
              )}
              {discount && (
                <span className="px-2 py-0.5 rounded bg-[#D96B52] text-[#FFF8F1] text-xs font-semibold">
                  -{discount}%
                </span>
              )}
            </div>

            <p className="text-sm text-[#7A5B4C] leading-relaxed">
              {quickViewProduct.shortDescription}
            </p>

            {/* Finish Selector */}
            <div className="space-y-1.5 pt-1">
              <label className="block text-xs font-semibold text-[#3B2117]">
                Finish &amp; Variant
              </label>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.purityOptions.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setSelectedPurity(option)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      selectedPurity === option
                        ? 'bg-[#5A2E1B] text-[#FFF8F1] border-[#5A2E1B]'
                        : 'bg-[#FFFFFF] text-[#3B2117] border-[#EAD8C6] hover:border-[#5A2E1B]'
                    }`}
                  >
                    {option}
                  </button>
                ))}
              </div>
            </div>

            {/* Size Selector */}
            <div className="space-y-1.5">
              <label className="block text-xs font-semibold text-[#3B2117]">
                Size / Fit
              </label>
              <div className="flex flex-wrap gap-2">
                {quickViewProduct.sizeOptions.map((size) => (
                  <button
                    key={size}
                    type="button"
                    onClick={() => setSelectedSize(size)}
                    className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                      selectedSize === size
                        ? 'bg-[#5A2E1B] text-[#FFF8F1] border-[#5A2E1B]'
                        : 'bg-[#FFFFFF] text-[#3B2117] border-[#EAD8C6] hover:border-[#5A2E1B]'
                    }`}
                  >
                    {size}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="space-y-3 pt-2 border-t border-[#EAD8C6]">
            <div className="flex items-center gap-2.5">
              <button
                type="button"
                onClick={() => {
                  addToCart(quickViewProduct, {
                    purity: selectedPurity,
                    size: selectedSize,
                  });
                  setQuickViewProduct(null);
                }}
                className="flex-1 h-11 px-5 inline-flex items-center justify-center gap-2 text-sm font-semibold bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] rounded-full transition-colors cursor-pointer"
              >
                <ShoppingBag className="w-4 h-4 text-[#D8B878]" />
                Add to Shopping Bag
              </button>

              <button
                type="button"
                onClick={() => toggleWishlist(quickViewProduct.id, quickViewProduct.name)}
                aria-label="Toggle wishlist"
                className={`w-11 h-11 rounded-full border flex items-center justify-center transition-colors cursor-pointer ${
                  wishlisted
                    ? 'bg-[#5A2E1B] text-[#D8B878] border-[#5A2E1B]'
                    : 'bg-[#FFFFFF] text-[#5A2E1B] border-[#EAD8C6] hover:border-[#5A2E1B]'
                }`}
              >
                <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
              </button>
            </div>

            <Link
              href={`/product/${quickViewProduct.slug}`}
              onClick={() => setQuickViewProduct(null)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#171411] hover:text-[#D97706] transition-colors"
            >
              View Full Craftsmanship Details
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
