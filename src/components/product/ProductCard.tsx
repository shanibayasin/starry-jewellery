'use client';

import Link from 'next/link';
import { Eye, Heart, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/store';
import { formatPkr, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

interface ProductCardProps {
  product: Product;
  showBadge?: boolean;
}

const BADGE_STYLES: Record<'New' | 'Hot' | 'Sale', string> = {
  New: 'bg-[#4E7E4E] text-[#FFFFFF]',
  Hot: 'bg-[#D25E48] text-[#FFFFFF]',
  Sale: 'bg-[#B9382C] text-[#FFFFFF]',
};

export function ProductCard({ product, showBadge = true }: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted, setQuickViewProduct } = useStore();
  const wishlisted = isWishlisted(product.id) || isWishlisted(product.slug);
  const discount = getDiscountPercent(product.pricePkr, product.oldPricePkr);

  const badgeType =
    product.badge ??
    (product.tag === 'New' || product.tag === 'Hot' || product.tag === 'Sale'
      ? product.tag
      : undefined);

  return (
    <article className="group flex flex-col">
      {/* Rounded Cream Image Card */}
      <div className="relative aspect-square rounded-xl overflow-hidden bg-[#F7EBDD] border border-[#EAD8C6] shadow-[0_6px_18px_-10px_rgba(59,33,23,0.16)] group-hover:shadow-[0_14px_28px_-12px_rgba(59,33,23,0.24)] group-hover:border-[#D8B878] transition-all duration-300 ease-luxury">
        <Link
          href={`/product/${product.slug}`}
          className="block w-full h-full"
          aria-label={`View ${product.name}`}
        >
          <LuxuryImage
            src={product.image}
            alt={product.name}
            objectPosition={product.imagePosition ?? 'center center'}
            className="w-full h-full object-cover transition-transform duration-500 ease-luxury group-hover:scale-105"
          />
        </Link>

        {/* Top-Left Status Tag (New / Hot / Sale) */}
        {showBadge && badgeType && (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide shadow-xs ${BADGE_STYLES[badgeType]}`}
          >
            {badgeType}
          </span>
        )}

        {/* Top-Right Wishlist Button */}
        <button
          type="button"
          onClick={() => toggleWishlist(product.id, product.name)}
          aria-label={
            wishlisted
              ? `Remove ${product.name} from wishlist`
              : `Add ${product.name} to wishlist`
          }
          className={`absolute top-2.5 right-2.5 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer ${
            wishlisted
              ? 'bg-[#5A2E1B] text-[#D8B878]'
              : 'bg-[#FFFFFF]/95 text-[#5A2E1B] hover:bg-[#5A2E1B] hover:text-[#FFF8F1]'
          }`}
        >
          <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
        </button>

        {/* Quick Actions Bar on Hover */}
        <div className="absolute inset-x-2.5 bottom-2.5 flex items-center gap-1.5 opacity-100 sm:opacity-0 sm:translate-y-1.5 sm:group-hover:opacity-100 sm:group-hover:translate-y-0 transition-all duration-200">
          <button
            type="button"
            onClick={() => addToCart(product)}
            className="flex-1 h-8 px-2.5 rounded-lg bg-[#5A2E1B]/95 hover:bg-[#3B2117] text-[#FFF8F1] text-[11px] font-semibold inline-flex items-center justify-center gap-1.5 shadow-sm transition-colors cursor-pointer whitespace-nowrap"
          >
            <ShoppingBag className="w-3.5 h-3.5 text-[#D8B878]" />
            <span>Add to Cart</span>
          </button>
          <button
            type="button"
            onClick={() => setQuickViewProduct(product)}
            aria-label={`Quick view ${product.name}`}
            className="w-8 h-8 rounded-lg bg-[#FFF8F1]/95 hover:bg-[#FFFFFF] text-[#3B2117] border border-[#EAD8C6] flex items-center justify-center shadow-sm transition-colors cursor-pointer shrink-0"
          >
            <Eye className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Product Name & Price Line */}
      <div className="pt-2.5 px-0.5 space-y-1">
        <Link href={`/product/${product.slug}`} className="block">
          <h3 className="font-sans text-[14px] sm:text-[15px] font-medium text-[#3B2117] group-hover:text-[#5A2E1B] transition-colors truncate">
            {product.name}
          </h3>
        </Link>

        <div className="flex items-center flex-wrap gap-1.5 sm:gap-2">
          <span className="text-[14px] sm:text-[15px] font-bold text-[#3B2117] tabular-nums">
            {formatPkr(product.pricePkr)}
          </span>

          {product.oldPricePkr && (
            <span className="text-xs text-[#8C6D5D] line-through tabular-nums">
              {formatPkr(product.oldPricePkr)}
            </span>
          )}

          {discount && (
            <span className="px-1.5 py-0.5 rounded bg-[#D96B52] text-[#FFF8F1] text-[10px] font-semibold leading-none tabular-nums">
              -{discount}%
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
