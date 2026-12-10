'use client';

import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  Check,
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
} from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPkr } from '@/data/catalog';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

function evaluateLocalCoupon(code: string, subtotal: number) {
  const upper = code.trim().toUpperCase();
  if (upper === 'ZARZA15') {
    const discountAmount = Math.round(subtotal * 0.15);
    return { valid: true, discountAmount, message: '15% Festive discount applied (ZARZA15).' };
  }
  if (upper === 'EID20') {
    const discountAmount = Math.round(subtotal * 0.2);
    return { valid: true, discountAmount, message: '20% Eid Privilege applied (EID20).' };
  }
  if (upper === 'ZARZA10' || upper === 'LUXEORA10') {
    const discountAmount = Math.round(subtotal * 0.1);
    return { valid: true, discountAmount, message: `10% Privilege applied (${upper}).` };
  }
  if (upper === 'BRIDAL1000') {
    if (subtotal < 4000) {
      return { valid: false, discountAmount: 0, message: 'Minimum order Rs. 4,000 required for BRIDAL1000.' };
    }
    return { valid: true, discountAmount: 1000, message: 'Rs. 1,000 Bridal gift applied (BRIDAL1000).' };
  }
  return null;
}

export default function CartPage() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    updateCartQuantity,
    removeFromCart,
    toggleWishlist,
    isWishlisted,
    notify,
  } = useStore();

  const [couponInput, setCouponInput] = useState('');
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountAmount: number;
    message: string;
  } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [applying, setApplying] = useState(false);

  const discountPkr = appliedCoupon ? Math.min(appliedCoupon.discountAmount, cartSubtotal) : 0;
  const netSubtotal = Math.max(0, cartSubtotal - discountPkr);
  const shippingCost = netSubtotal >= 3000 || netSubtotal === 0 ? 0 : 200;
  const total = netSubtotal + shippingCost;

  const handleApplyCoupon = async (e: React.FormEvent) => {
    e.preventDefault();
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    setCouponError('');
    setApplying(true);

    try {
      const res = await fetch('/api/coupons/validate', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ code, subtotal: cartSubtotal }),
      });
      const data = (await res.json()) as {
        valid?: boolean;
        discountAmount?: number;
        message?: string;
        code?: string;
        error?: string;
      };
      if (res.ok && data.valid) {
        setAppliedCoupon({
          code: data.code || code,
          discountAmount: data.discountAmount ?? 0,
          message: data.message || `Coupon ${code} applied.`,
        });
        notify(data.message || `Coupon ${code} applied.`);
        setApplying(false);
        return;
      }
    } catch {
      // Fallback to local promotional codes
    }

    const local = evaluateLocalCoupon(code, cartSubtotal);
    if (local) {
      if (local.valid) {
        setAppliedCoupon({
          code,
          discountAmount: local.discountAmount,
          message: local.message,
        });
        notify(local.message);
      } else {
        setAppliedCoupon(null);
        setCouponError(local.message);
      }
    } else {
      setAppliedCoupon(null);
      setCouponError('Invalid code. Try ZARZA15, EID20, or BRIDAL1000.');
    }
    setApplying(false);
  };

  const checkoutHref = appliedCoupon
    ? `/checkout?coupon=${encodeURIComponent(appliedCoupon.code)}`
    : '/checkout';

  return (
    <div className="bg-[#FFF8F1] min-h-screen py-8 sm:py-12">
      <div className="max-w-[1160px] mx-auto px-4 sm:px-6 lg:px-8">
        {cart.length === 0 ? (
          <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-3xl p-12 text-center space-y-4 max-w-xl mx-auto shadow-[0_12px_32px_-16px_rgba(59,33,23,0.14)]">
            <div className="w-16 h-16 mx-auto rounded-full bg-[#F1DFD0] flex items-center justify-center text-[#5A2E1B]">
              <ShoppingBag className="w-7 h-7" />
            </div>
            <h1 className="font-serif text-3xl font-semibold text-[#3B2117]">
              Your Cart (0 items)
            </h1>
            <p className="text-sm text-[#7A5B4C]">
              Discover handcrafted pearl jhumkas, luxury handbags, hair bows, and curated keepsakes.
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center gap-2 px-7 py-3 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-sm font-semibold hover:bg-[#3B2117] transition-colors"
            >
              <span>Continue Shopping</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Main Cart Card */}
            <div className="lg:col-span-7 bg-[#FFFDF9] border border-[#EAD8C6] rounded-3xl p-6 sm:p-8 shadow-[0_12px_32px_-16px_rgba(59,33,23,0.14)]">
              <div className="flex flex-wrap items-center justify-between gap-3 pb-5 border-b border-[#EFE3D6]">
                <h1 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3B2117]">
                  Your Cart{' '}
                  <span className="font-sans text-base font-normal text-[#7A5B4C] tabular-nums">
                    ({cartCount} {cartCount === 1 ? 'item' : 'items'})
                  </span>
                </h1>
                <Link
                  href="/shop"
                  className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#5A2E1B] hover:underline"
                >
                  <span>Continue Shopping</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <ul className="divide-y divide-[#EFE3D6]">
                {cart.map((item) => {
                  const wishlisted = isWishlisted(item.product.id) || isWishlisted(item.product.slug);
                  return (
                    <li
                      key={`${item.product.id}-${item.selectedPurity}-${item.selectedSize}`}
                      className="py-5 flex gap-4 sm:gap-5 items-center"
                    >
                      <Link
                        href={`/product/${item.product.slug}`}
                        className="w-20 h-20 sm:w-24 sm:h-24 rounded-2xl overflow-hidden bg-[#F7EBDD] border border-[#EAD8C6] shrink-0"
                      >
                        <LuxuryImage src={item.product.image} alt={item.product.name} />
                      </Link>

                      <div className="flex-1 min-w-0 space-y-2">
                        <div className="flex items-start justify-between gap-2">
                          <div>
                            <Link
                              href={`/product/${item.product.slug}`}
                              className="font-serif text-lg sm:text-xl font-semibold text-[#3B2117] hover:text-[#5A2E1B] line-clamp-1"
                            >
                              {item.product.name}
                            </Link>
                            <p className="text-xs text-[#7A5B4C] mt-0.5">
                              {item.selectedPurity} · {item.selectedSize}
                            </p>
                          </div>
                          <p className="text-base font-bold text-[#3B2117] tabular-nums shrink-0">
                            {formatPkr(item.product.pricePkr * item.quantity)}
                          </p>
                        </div>

                        <div className="flex items-center justify-between pt-1">
                          <div className="inline-flex items-center border border-[#EAD8C6] rounded-full bg-[#FAF4ED] px-1">
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(
                                  item.product.id,
                                  item.selectedPurity,
                                  item.selectedSize,
                                  -1
                                )
                              }
                              aria-label="Decrease quantity"
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[#3B2117] hover:bg-[#F1DFD0] cursor-pointer"
                            >
                              <Minus className="w-3 h-3" />
                            </button>
                            <span className="px-3 text-xs font-semibold text-[#3B2117] tabular-nums">
                              {item.quantity}
                            </span>
                            <button
                              type="button"
                              onClick={() =>
                                updateCartQuantity(
                                  item.product.id,
                                  item.selectedPurity,
                                  item.selectedSize,
                                  1
                                )
                              }
                              aria-label="Increase quantity"
                              className="w-7 h-7 rounded-full flex items-center justify-center text-[#3B2117] hover:bg-[#F1DFD0] cursor-pointer"
                            >
                              <Plus className="w-3 h-3" />
                            </button>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              onClick={() => toggleWishlist(item.product.id, item.product.name)}
                              aria-label="Save for later"
                              className={`p-2 rounded-lg transition-colors cursor-pointer ${
                                wishlisted
                                  ? 'text-[#5A2E1B] bg-[#F1DFD0]'
                                  : 'text-[#8C6D5D] hover:text-[#5A2E1B] hover:bg-[#FAF4ED]'
                              }`}
                            >
                              <Heart className={`w-4 h-4 ${wishlisted ? 'fill-current' : ''}`} />
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                removeFromCart(
                                  item.product.id,
                                  item.selectedPurity,
                                  item.selectedSize
                                )
                              }
                              aria-label={`Remove ${item.product.name}`}
                              className="p-2 rounded-lg text-[#8C6D5D] hover:text-[#B94A3E] hover:bg-[#FDE9E7] transition-colors cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Right Column: Coupon + Totals + Proceed to Checkout */}
            <aside className="lg:col-span-5 bg-[#FFFDF9] border border-[#EAD8C6] rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_12px_32px_-16px_rgba(59,33,23,0.14)]">
              {/* Apply Coupon */}
              <form onSubmit={handleApplyCoupon} className="space-y-2.5 pb-5 border-b border-[#EFE3D6]">
                <label
                  htmlFor="cart-coupon"
                  className="text-sm font-bold text-[#3B2117] flex items-center gap-1.5"
                >
                  <Tag className="w-4 h-4 text-[#9A7138]" />
                  <span>Apply Coupon</span>
                </label>
                <div className="flex gap-2">
                  <input
                    id="cart-coupon"
                    type="text"
                    value={couponInput}
                    onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                    placeholder="Enter coupon code (e.g. ZARZA15)"
                    className="flex-1 h-11 px-3.5 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] placeholder:text-[#9B7F71] uppercase focus:border-[#5A2E1B] focus:outline-none"
                  />
                  <button
                    type="submit"
                    disabled={applying}
                    className="px-5 h-11 rounded-xl bg-[#5A2E1B] hover:bg-[#3B2117] text-[#FFF8F1] text-xs font-semibold transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {applying ? '...' : 'Apply'}
                  </button>
                </div>
                {couponError && <p className="text-xs text-[#B94A3E] font-medium">{couponError}</p>}
                {appliedCoupon && (
                  <p className="text-xs text-[#226A3E] font-semibold flex items-center gap-1.5">
                    <Check className="w-3.5 h-3.5" />
                    <span>{appliedCoupon.message}</span>
                  </p>
                )}
              </form>

              {/* Price Breakdown */}
              <div className="space-y-3 text-sm">
                <div className="flex justify-between">
                  <span className="text-[#7A5B4C]">Subtotal</span>
                  <span className="font-semibold text-[#3B2117] tabular-nums">
                    {formatPkr(cartSubtotal)}
                  </span>
                </div>
                {discountPkr > 0 && (
                  <div className="flex justify-between text-[#226A3E]">
                    <span>Discount ({appliedCoupon?.code})</span>
                    <span className="font-semibold tabular-nums">-{formatPkr(discountPkr)}</span>
                  </div>
                )}
                <div className="flex justify-between">
                  <span className="text-[#7A5B4C]">Shipping</span>
                  <span className="font-semibold text-[#3B2117] tabular-nums">
                    {shippingCost === 0 ? 'Free' : formatPkr(shippingCost)}
                  </span>
                </div>
                {shippingCost > 0 && (
                  <p className="text-[11px] text-[#8C6D5D]">
                    Add {formatPkr(3000 - netSubtotal)} more for free nationwide delivery.
                  </p>
                )}
              </div>

              <div className="pt-4 border-t border-[#EFE3D6] flex justify-between items-baseline">
                <span className="text-base font-bold text-[#3B2117]">Total</span>
                <span className="text-2xl font-bold text-[#3B2117] tabular-nums">
                  {formatPkr(total)}
                </span>
              </div>

              <Link
                href={checkoutHref}
                className="w-full h-12 rounded-xl bg-[#5A2E1B] hover:bg-[#3B2117] text-[#FFF8F1] text-sm font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm"
              >
                <span>Proceed to Checkout</span>
                <ArrowRight className="w-4 h-4 text-[#D8B878]" />
              </Link>
            </aside>
          </div>
        )}
      </div>
    </div>
  );
}
