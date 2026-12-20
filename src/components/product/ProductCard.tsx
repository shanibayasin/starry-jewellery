'use client';

import { useRef, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Heart, Plus, ShoppingBag } from 'lucide-react';
import type { Product } from '@/types/store';
import { formatPkr, getDiscountPercent, IMAGES } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { isActiveNewArrival } from '@/lib/newArrivals';
import { getCloudinaryImageUrl } from '@/lib/cloudinaryImage';
import { getUniqueProductImageSources } from '@/lib/productImageDisplay';

interface ProductCardProps {
  product: Product;
  showBadge?: boolean;
  mobileHidden?: boolean;
  presentation?: 'default' | 'newArrival' | 'discover' | 'editorialSale';
  onImageError?: () => void;
}

const BADGE_STYLES: Record<'New' | 'Hot' | 'Sale', string> = {
  New: 'bg-[#4E7E4E] text-[#FFFFFF]',
  Hot: 'bg-[#D25E48] text-[#FFFFFF]',
  Sale: 'bg-[#B9382C] text-[#FFFFFF]',
};

export function ProductCard({
  product,
  showBadge = true,
  mobileHidden = false,
  presentation = 'default',
  onImageError,
}: ProductCardProps) {
  const { addToCart, toggleWishlist, isWishlisted } = useStore();
  const wishlisted = isWishlisted(product.id) || isWishlisted(product.slug);
  const discount = getDiscountPercent(product.pricePkr, product.oldPricePkr);
  const isNewArrivalPresentation = presentation === 'newArrival';
  const isDiscoverPresentation = presentation === 'discover';
  const isEditorialSalePresentation = presentation === 'editorialSale';
  const hasActiveNewArrivalBadge = isActiveNewArrival(product);
  const cardImages = getUniqueProductImageSources(
    [product.image, ...product.gallery, ...product.images],
    product.image,
    [IMAGES.starryGiftBox]
  ).map((image) => getCloudinaryImageUrl(image, 'w_600,f_auto,q_auto'));
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);
  const secondaryImage = isEditorialSalePresentation
    ? undefined
    : cardImages.find((image, index) => index !== activeImageIndex);
  const primaryImage = cardImages[activeImageIndex] ?? product.image;

  const handleTouchStart = (event: React.TouchEvent<HTMLElement>) => {
    const touch = event.touches[0];
    touchStartRef.current = touch ? { x: touch.clientX, y: touch.clientY } : null;
    swipedRef.current = false;
  };

  const handleTouchEnd = (event: React.TouchEvent<HTMLElement>) => {
    const start = touchStartRef.current;
    const touch = event.changedTouches[0];
    touchStartRef.current = null;
    if (!start || !touch || cardImages.length < 2) return;

    const deltaX = touch.clientX - start.x;
    const deltaY = touch.clientY - start.y;
    if (Math.abs(deltaX) < 45 || Math.abs(deltaX) <= Math.abs(deltaY) * 1.2) return;

    swipedRef.current = true;
    setActiveImageIndex((current) =>
      deltaX < 0
        ? (current + 1) % cardImages.length
        : (current - 1 + cardImages.length) % cardImages.length
    );
  };

  const badgeType =
    hasActiveNewArrivalBadge
      ? 'New'
      : (product.badge === 'New' ? undefined : product.badge) ??
        (product.tag === 'Hot' || product.tag === 'Sale' ? product.tag : undefined);

  return (
    <article
      className={`group relative flex flex-col${mobileHidden ? ' hidden sm:flex' : ''}`}
      style={{ touchAction: 'pan-y' }}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
      onClickCapture={(event) => {
        if (!swipedRef.current) return;
        event.preventDefault();
        event.stopPropagation();
        swipedRef.current = false;
      }}
    >
      <Link
        href={`/product/${product.slug}`}
        prefetch={false}
        className="absolute inset-0 z-10"
        aria-label={`View ${product.name}`}
      />
      {/* Rounded Cream Image Card */}
      <div
        className={`product-card-media relative overflow-hidden transition-all duration-300 ease-luxury ${
          isEditorialSalePresentation
            ? 'aspect-square rounded-[10px] bg-[#F4F1EC]'
            : isDiscoverPresentation
            ? 'aspect-[2/3] rounded-none border-0 bg-[#F7F3ED] shadow-none'
            : isNewArrivalPresentation
              ? 'aspect-[2/3] rounded-[20px] border border-[#EAD8C6] bg-[#F7EBDD] shadow-[0_6px_18px_-10px_rgba(59,33,23,0.16)] group-hover:shadow-[0_14px_28px_-12px_rgba(59,33,23,0.24)] group-hover:border-[#D8B878] product-card-media--touch-actions'
              : 'aspect-square rounded-xl border border-[#EAD8C6] bg-[#F7EBDD] shadow-[0_6px_18px_-10px_rgba(59,33,23,0.16)] group-hover:shadow-[0_14px_28px_-12px_rgba(59,33,23,0.24)] group-hover:border-[#D8B878]'
        }${
          secondaryImage ? ' product-card-media--has-secondary' : ''
        }`}
      >
        <div className="block w-full h-full">
          <LuxuryImage
            src={primaryImage}
            alt={product.name}
            objectPosition={product.imagePosition ?? 'center center'}
            onImageError={isEditorialSalePresentation ? onImageError : undefined}
            className={`product-card-primary-image absolute inset-0 w-full h-full ${
              isDiscoverPresentation || isNewArrivalPresentation
                ? 'object-contain'
                : 'object-cover'
            }`}
          />
          {secondaryImage && (
            <LuxuryImage
              src={secondaryImage}
              alt={`${product.name} alternate view`}
              objectPosition={product.imagePosition ?? 'center center'}
              className={`product-card-secondary-image absolute inset-0 w-full h-full ${
                isDiscoverPresentation || isNewArrivalPresentation
                  ? 'object-contain'
                  : 'object-cover'
              }`}
            />
          )}
        </div>

        {isNewArrivalPresentation && cardImages.length > 1 && (
          <div
            className="absolute bottom-2 left-1/2 z-20 flex -translate-x-1/2 items-center gap-1.5 sm:bottom-3"
            aria-label={`${cardImages.length} product images`}
          >
            {cardImages.map((image, index) => (
              <button
                key={`${product.id}-image-${index}`}
                type="button"
                onClick={() => setActiveImageIndex(index)}
                aria-label={`Show image ${index + 1} of ${cardImages.length} for ${product.name}`}
                aria-pressed={activeImageIndex === index}
                className={`h-2 w-2 rounded-full border border-white shadow-[0_1px_3px_rgba(0,0,0,0.65)] transition-colors ${
                  activeImageIndex === index ? 'bg-[#171411]' : 'bg-transparent'
                }`}
              />
            ))}
          </div>
        )}

        {/* Top-Left Status Tag (New / Hot / Sale) */}
        {showBadge && hasActiveNewArrivalBadge ? (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide shadow-xs ${BADGE_STYLES.New}`}
          >
            New
          </span>
        ) : showBadge && isEditorialSalePresentation && discount ? (
          <span className="absolute left-2.5 top-2.5 rounded-[2px] bg-[#24211F] px-2.5 py-1 text-[11px] font-medium tracking-wide text-white sm:left-3 sm:top-3 sm:text-xs">
            {discount}% off
          </span>
        ) : showBadge && isNewArrivalPresentation && discount ? (
          <span className="absolute left-0 top-0 rounded-br-2xl bg-[#B9382C] px-3 py-2 text-center text-white shadow-md">
            <span className="block text-[9px] font-semibold uppercase tracking-[0.16em]">
              Sale
            </span>
            <span className="block text-sm font-bold leading-tight">{discount}% Off</span>
          </span>
        ) : showBadge && badgeType ? (
          <span
            className={`absolute top-2.5 left-2.5 px-2.5 py-0.5 rounded-full text-[11px] font-semibold tracking-wide shadow-xs ${BADGE_STYLES[badgeType]}`}
          >
            {badgeType}
          </span>
        ) : null}

        {/* Top-Right Wishlist Button */}
        {!isNewArrivalPresentation &&
          !isDiscoverPresentation &&
          !isEditorialSalePresentation && (
          <button
            type="button"
            onClick={() => toggleWishlist(product.id, product.name)}
            aria-label={
              wishlisted
                ? `Remove ${product.name} from wishlist`
                : `Add ${product.name} to wishlist`
            }
            className={`absolute top-2.5 right-2.5 z-20 w-8 h-8 rounded-full flex items-center justify-center shadow-sm transition-all duration-200 cursor-pointer ${
              wishlisted
                ? 'bg-[#5A2E1B] text-[#D8B878]'
                : 'bg-[#FFFFFF]/95 text-[#5A2E1B] hover:bg-[#5A2E1B] hover:text-[#FFF8F1]'
            }`}
          >
            <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
          </button>
        )}

        {/* Quick Actions Bar on Hover */}
        {!isDiscoverPresentation && !isEditorialSalePresentation && <div
          className={`product-card-actions absolute flex items-center ${
            isNewArrivalPresentation
              ? 'inset-x-2 bottom-2 sm:inset-x-3 sm:bottom-3'
              : 'inset-x-2.5 bottom-2.5 gap-1.5'
          } z-20`}
        >
          <button
            type="button"
            onClick={() => addToCart(product)}
            aria-label={`Add ${product.name} to cart`}
            className={`${
              isNewArrivalPresentation
                ? 'h-10 w-10 rounded-xl bg-[#241F1B]/95 text-base sm:h-14 sm:w-full'
                : 'w-9 h-9 rounded-lg bg-[#5A2E1B]/95 text-sm'
            } hover:bg-[#3B2117] text-[#FFF8F1] border border-[#EAD8C6]/70 flex items-center justify-center gap-2 font-semibold shadow-sm transition-colors cursor-pointer shrink-0`}
          >
            {isNewArrivalPresentation ? (
              <>
                <Plus className="h-5 w-5 text-white sm:hidden" />
                <ShoppingBag className="hidden h-4 w-4 text-[#D8B878] sm:block" />
                <span className="hidden sm:inline">Add to cart</span>
              </>
            ) : (
              <ShoppingBag className="h-4 w-4 text-[#D8B878]" />
            )}
          </button>
        </div>}
      </div>

      {isEditorialSalePresentation ? (
        <div className="pointer-events-none flex flex-1 flex-col pt-3">
          <p className="mb-1.5 text-[10px] font-normal uppercase tracking-[0.14em] text-[#77716C] sm:text-xs">
            {product.categoryLabel}
          </p>
          <Link
            href={`/product/${product.slug}`}
            prefetch={false}
            className="pointer-events-auto relative z-20 block"
          >
            <h3 className="line-clamp-2 min-h-[2.75rem] text-[13px] font-normal leading-snug text-[#24211F] transition-colors group-hover:text-[#6A4B31] sm:text-base">
              {product.name}
            </h3>
          </Link>
          <div className="mt-1.5 flex flex-wrap items-baseline gap-x-2 gap-y-1">
            <span className="tabular-nums text-[13px] font-semibold text-[#24211F] sm:text-base">
              {formatPkr(product.pricePkr)}
            </span>
            {discount && product.oldPricePkr ? (
              <span className="tabular-nums text-[12px] text-[#77716C] line-through sm:text-sm">
                {formatPkr(product.oldPricePkr)}
              </span>
            ) : null}
          </div>
          {product.stock === 0 ? (
            <p className="mt-2 text-[11px] text-[#77716C] sm:text-xs">Out of stock</p>
          ) : product.stock <= 5 ? (
            <p className="mt-2 text-[11px] text-[#77716C] sm:text-xs">
              Only {product.stock} left
            </p>
          ) : null}
          <Link
            href={`/product/${product.slug}`}
            prefetch={false}
            className="pointer-events-auto relative z-20 mt-auto flex items-center justify-between gap-3 border-b border-[#E8E4DE] pt-4 pb-2.5 text-[12px] font-semibold text-[#24211F] transition-colors hover:border-[#9A8059] sm:text-sm"
          >
            <span className="relative after:absolute after:bottom-0 after:left-0 after:h-px after:w-0 after:bg-current after:transition-all after:duration-300 group-hover:after:w-full">
              Choose your piece
            </span>
            <ArrowRight className="h-4 w-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      ) : (
      /* Product Name & Price Line */
      <div className="pointer-events-none pt-2.5 px-0.5 space-y-1">
        <Link
          href={`/product/${product.slug}`}
          prefetch={false}
          className="pointer-events-auto relative z-20 block"
        >
          <h3
            className={`font-sans ${
              isDiscoverPresentation
                ? 'text-[15px] font-normal text-[#24211F] sm:text-[18px]'
                : isNewArrivalPresentation
                  ? 'truncate text-[14px] font-medium leading-snug text-[#3B2117] sm:text-[17px] sm:leading-normal'
                  : 'text-[14px] font-medium text-[#3B2117] sm:text-[15px]'
            } group-hover:text-[#5A2E1B] transition-colors${
              isNewArrivalPresentation ? '' : ' truncate'
            }`}
          >
            {product.name}
          </h3>
        </Link>

        <div
          className={`flex items-center flex-wrap ${
            isNewArrivalPresentation
              ? 'flex-nowrap gap-1 whitespace-nowrap sm:gap-2'
              : 'gap-1.5 sm:gap-2'
          }`}
        >
          <span className={`tabular-nums ${
            isDiscoverPresentation
              ? 'text-[16px] font-normal text-[#24211F] sm:text-[18px]'
              : 'text-[14px] font-bold text-[#3B2117] sm:text-[15px]'
          }`}>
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
      )}
    </article>
  );
}
