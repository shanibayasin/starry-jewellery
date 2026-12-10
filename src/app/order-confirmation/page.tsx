'use client';

import { CheckCircle2 } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { formatPkr } from '@/data/catalog';
import { Button } from '@/components/ui/Button';

export default function OrderConfirmationPage() {
  const { lastOrder } = useStore();

  if (!lastOrder) {
    return (
      <div className="max-w-2xl mx-auto px-4 py-20 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-[#171411]">
          No Recent Order Found
        </h1>
        <p className="text-sm text-[#77716A]">
          Explore our jewellery collection and add items to your bag to place an order.
        </p>
        <Button to="/shop" variant="primary">
          Return to Shop
        </Button>
      </div>
    );
  }

  return (
    <div className="bg-[#F8F5EF] min-h-screen py-14 lg:py-20">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        <div className="bg-[#FFFFFF] border border-[#171411]/10 rounded-sm p-8 sm:p-10 space-y-6">
          <div className="flex items-start gap-4">
            <CheckCircle2 className="w-10 h-10 text-[#D97706] shrink-0" />
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-widest text-[#D97706]">
                Order Confirmed · {lastOrder.orderNumber}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#171411]">
                Thank You, {lastOrder.fullName}
              </h1>
              <p className="text-sm text-[#77716A]">
                Recorded on {lastOrder.createdAt} for insured delivery to {lastOrder.city},
                Pakistan.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 py-4 border-y border-[#171411]/10 text-sm">
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#77716A]">
                Shipping Destination
              </p>
              <p className="font-medium text-[#171411]">{lastOrder.fullName}</p>
              <p className="text-[#77716A]">{lastOrder.address}</p>
              <p className="text-[#77716A]">
                {lastOrder.city}
                {lastOrder.postalCode ? `, ${lastOrder.postalCode}` : ''}, Pakistan
              </p>
              <p className="text-[#77716A]">{lastOrder.phone}</p>
            </div>
            <div className="space-y-1">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#77716A]">
                Payment &amp; Status
              </p>
              <p className="font-medium text-[#171411]">{lastOrder.paymentMethod}</p>
              <p className="text-[#77716A]">{lastOrder.email}</p>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#D97706] pt-1">
                Status: {lastOrder.status ?? 'pending'}
              </p>
            </div>
          </div>

          <div className="space-y-3">
            <h2 className="font-serif text-xl font-semibold text-[#171411]">Selected Pieces</h2>
            <ul className="divide-y divide-[#171411]/10 text-sm">
              {lastOrder.items.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedPurity}-${item.selectedSize}`}
                  className="py-3 flex justify-between gap-4"
                >
                  <div>
                    <p className="font-medium text-[#171411]">
                      {item.product.name} × {item.quantity}
                    </p>
                    <p className="text-xs text-[#77716A]">
                      {item.selectedPurity} · {item.selectedSize}
                    </p>
                  </div>
                  <p className="font-semibold text-[#171411] tabular-nums">
                    {formatPkr(item.product.pricePkr * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>
          </div>

          <div className="pt-4 border-t border-[#171411]/10 space-y-2 text-sm">
            <div className="flex justify-between text-[#77716A]">
              <span>Subtotal</span>
              <span className="tabular-nums">{formatPkr(lastOrder.subtotalPkr)}</span>
            </div>
            {Boolean(lastOrder.discountPkr && lastOrder.discountPkr > 0) && (
              <div className="flex justify-between text-[#D97706]">
                <span>Coupon Discount ({lastOrder.couponCode})</span>
                <span className="tabular-nums">-{formatPkr(lastOrder.discountPkr ?? 0)}</span>
              </div>
            )}
            <div className="flex justify-between text-[#77716A]">
              <span>Insured Shipping</span>
              <span className="tabular-nums">
                {lastOrder.shippingPkr === 0 ? 'Complimentary' : formatPkr(lastOrder.shippingPkr)}
              </span>
            </div>
            <div className="flex justify-between text-base font-semibold text-[#171411] pt-2">
              <span>Order Total</span>
              <span className="tabular-nums">{formatPkr(lastOrder.totalPkr)}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <Button to="/shop" variant="primary">
              Continue Shopping
            </Button>
            <Button to="/" variant="outline">
              Return Home
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
