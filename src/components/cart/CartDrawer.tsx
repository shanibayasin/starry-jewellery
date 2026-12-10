'use client';

import Link from 'next/link';
import { Minus, Plus, ShoppingBag, Trash2, X, ArrowRight } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPkr } from '@/data/catalog';
import { LuxuryImage } from '@/components/ui/LuxuryImage';

export function CartDrawer() {
  const {
    cart,
    cartCount,
    cartSubtotal,
    isCartDrawerOpen,
    setCartDrawerOpen,
    updateCartQuantity,
    removeFromCart,
  } = useStore();

  if (!isCartDrawerOpen) return null;

  const freeShippingThreshold = 3000;
  const remainingForFreeShipping = Math.max(0, freeShippingThreshold - cartSubtotal);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag"
      className="fixed inset-0 z-50 flex justify-end bg-[#3B2117]/55 backdrop-blur-xs"
      onClick={() => setCartDrawerOpen(false)}
    >
      <aside
        className="w-full max-w-md bg-[#FFF8F1] h-full flex flex-col border-l border-[#EAD8C6] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="px-6 py-5 border-b border-[#EAD8C6] flex items-center justify-between">
          <div>
            <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
              Shopping Bag ({cartCount})
            </h2>
            <p className="text-xs text-[#7A5B4C] mt-0.5">
              {remainingForFreeShipping === 0
                ? 'Qualifies for Free Delivery across Pakistan'
                : `Add ${formatPkr(remainingForFreeShipping)} more for Free Delivery across Pakistan`}
            </p>
          </div>
          <button
            type="button"
            onClick={() => setCartDrawerOpen(false)}
            aria-label="Close shopping bag"
            className="w-10 h-10 rounded-full flex items-center justify-center text-[#3B2117] hover:bg-[#F1DFD0] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Items */}
        <div className="flex-1 overflow-y-auto px-6 py-5">
          {cart.length === 0 ? (
            <div className="h-full flex flex-col items-center justify-center text-center py-12 space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#F1DFD0] flex items-center justify-center text-[#5A2E1B]">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <div className="space-y-1">
                <p className="font-serif text-xl font-semibold text-[#3B2117]">
                  Your shopping bag is empty
                </p>
                <p className="text-sm text-[#7A5B4C] max-w-xs">
                  Explore our pearl jhumkas, handbags, hair accessories, and bridal sets.
                </p>
              </div>
              <Link
                href="/shop"
                onClick={() => setCartDrawerOpen(false)}
                className="px-6 py-2.5 text-sm font-medium bg-[#5A2E1B] text-[#FFF8F1] rounded-full hover:bg-[#3B2117] transition-colors"
              >
                Explore Collection
              </Link>
            </div>
          ) : (
            <ul className="divide-y divide-[#EFE3D6]">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedPurity}-${item.selectedSize}`}
                  className="py-4 flex gap-4"
                >
                  <Link
                    href={`/product/${item.product.slug}`}
                    onClick={() => setCartDrawerOpen(false)}
                    className="w-20 h-20 rounded-xl overflow-hidden bg-[#F7EBDD] border border-[#EAD8C6] shrink-0"
                  >
                    <LuxuryImage src={item.product.image} alt={item.product.name} />
                  </Link>

                  <div className="flex-1 min-w-0 flex flex-col justify-between">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <Link
                          href={`/product/${item.product.slug}`}
                          onClick={() => setCartDrawerOpen(false)}
                          className="font-serif text-base font-semibold text-[#3B2117] hover:text-[#5A2E1B] line-clamp-1"
                        >
                          {item.product.name}
                        </Link>
                        <p className="text-xs text-[#7A5B4C] mt-0.5">
                          {item.selectedPurity} · {item.selectedSize}
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() =>
                          removeFromCart(item.product.id, item.selectedPurity, item.selectedSize)
                        }
                        aria-label={`Remove ${item.product.name}`}
                        className="text-[#8C6D5D] hover:text-[#B94A3E] p-1 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>

                    <div className="flex items-center justify-between pt-2">
                      <div className="inline-flex items-center border border-[#EAD8C6] bg-[#FFFDF9] rounded-full px-0.5">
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
                        <span className="px-2.5 text-xs font-semibold text-[#3B2117] tabular-nums">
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

                      <span className="text-sm font-bold text-[#3B2117] tabular-nums">
                        {formatPkr(item.product.pricePkr * item.quantity)}
                      </span>
                    </div>
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>

        {/* Footer */}
        {cart.length > 0 && (
          <div className="p-6 bg-[#FDF3E7] border-t border-[#EAD8C6] space-y-4">
            <div className="flex items-center justify-between text-sm">
              <span className="text-[#7A5B4C] font-medium">Subtotal</span>
              <span className="text-lg font-bold text-[#3B2117] tabular-nums">
                {formatPkr(cartSubtotal)}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3">
              <Link
                href="/cart"
                onClick={() => setCartDrawerOpen(false)}
                className="h-11 inline-flex items-center justify-center text-sm font-semibold border border-[#EAD8C6] bg-[#FFFDF9] text-[#3B2117] hover:border-[#5A2E1B] rounded-xl transition-colors"
              >
                View Cart
              </Link>
              <Link
                href="/checkout"
                onClick={() => setCartDrawerOpen(false)}
                className="h-11 inline-flex items-center justify-center gap-1.5 text-sm font-semibold bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] rounded-xl transition-colors"
              >
                Checkout
                <ArrowRight className="w-4 h-4 text-[#D8B878]" />
              </Link>
            </div>
          </div>
        )}
      </aside>
    </div>
  );
}
