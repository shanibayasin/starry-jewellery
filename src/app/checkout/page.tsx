'use client';

import { Suspense, useEffect, useState } from 'react';
import Link from 'next/link';
import { useRouter, useSearchParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { Check, ShieldCheck, Tag } from 'lucide-react';
import { useStore } from '@/context/StoreContext';
import { PAKISTAN_CITIES, formatPkr } from '@/data/catalog';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import type { OrderRecord, OrderSummary } from '@/types/store';

const checkoutSchema = z.object({
  fullName: z.string().trim().min(2, 'Full name is required').max(100),
  email: z.string().trim().email('Valid email address is required'),
  phone: z.string().trim().min(7, 'Valid Pakistan phone number is required').max(30),
  city: z.string().trim().min(2, 'Please select a city'),
  address: z.string().trim().min(5, 'Street address is required').max(300),
  postalCode: z.string().trim().min(3, 'Postal code is required').max(20),
});

type CheckoutValues = z.infer<typeof checkoutSchema>;

function evaluateLocalCoupon(code: string, subtotal: number) {
  const upper = code.trim().toUpperCase();
  if (upper === 'ZARZA15') {
    return { valid: true, discountAmount: Math.round(subtotal * 0.15), message: '15% discount applied (ZARZA15).' };
  }
  if (upper === 'EID20') {
    return { valid: true, discountAmount: Math.round(subtotal * 0.2), message: '20% discount applied (EID20).' };
  }
  if (upper === 'ZARZA10' || upper === 'LUXEORA10') {
    return { valid: true, discountAmount: Math.round(subtotal * 0.1), message: `10% discount applied (${upper}).` };
  }
  if (upper === 'BRIDAL1000' && subtotal >= 4000) {
    return { valid: true, discountAmount: 1000, message: 'Rs. 1,000 bridal gift applied.' };
  }
  return null;
}

function CheckoutContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const urlCoupon = searchParams.get('coupon') ?? '';
  const { cart, cartSubtotal, clearCart, setLastOrder, user, notify } = useStore();

  const [paymentMethod, setPaymentMethod] =
    useState<OrderSummary['paymentMethod']>('Cash on Delivery');
  const [couponInput, setCouponInput] = useState(urlCoupon);
  const [appliedCoupon, setAppliedCoupon] = useState<{
    code: string;
    discountAmount: number;
    message: string;
  } | null>(null);
  const [couponError, setCouponError] = useState('');
  const [validatingCoupon, setValidatingCoupon] = useState(false);
  const [submitError, setSubmitError] = useState('');

  useEffect(() => {
    if (urlCoupon && cartSubtotal > 0 && !appliedCoupon) {
      const local = evaluateLocalCoupon(urlCoupon, cartSubtotal);
      if (local?.valid) {
        setAppliedCoupon({
          code: urlCoupon.toUpperCase(),
          discountAmount: local.discountAmount,
          message: local.message,
        });
      }
    }
  }, [urlCoupon, cartSubtotal, appliedCoupon]);

  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isSubmitting },
  } = useForm<CheckoutValues>({
    resolver: zodResolver(checkoutSchema),
    defaultValues: {
      fullName: user?.name || '',
      email: user?.email || '',
      phone: user?.phone || '',
      city: user?.city || 'Lahore',
      address: '',
      postalCode: '',
    },
  });

  const watchedCity = watch('city');
  const discountPkr = appliedCoupon?.discountAmount ?? 0;
  const netSubtotal = Math.max(0, cartSubtotal - discountPkr);
  const shippingCost = netSubtotal >= 3000 || netSubtotal === 0 ? 0 : 200;
  const total = netSubtotal + shippingCost;

  if (cart.length === 0) {
    return (
      <div className="bg-[#FFF8F1] min-h-screen px-4 py-20 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-[#3B2117]">Your cart is empty</h1>
        <p className="text-sm text-[#7A5B4C]">
          Please add at least one piece before proceeding to checkout.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-sm font-semibold hover:bg-[#3B2117]"
        >
          Explore Collection
        </Link>
      </div>
    );
  }

  const handleApplyCoupon = async () => {
    const code = couponInput.trim().toUpperCase();
    if (!code) return;
    setCouponError('');
    setValidatingCoupon(true);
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
          message: data.message || 'Coupon applied.',
        });
        notify(data.message || 'Coupon applied.');
        setValidatingCoupon(false);
        return;
      }
    } catch {
      // Fallback below
    }

    const local = evaluateLocalCoupon(code, cartSubtotal);
    if (local?.valid) {
      setAppliedCoupon({
        code,
        discountAmount: local.discountAmount,
        message: local.message,
      });
      notify(local.message);
    } else {
      setCouponError('Invalid coupon code. Try ZARZA15, EID20, or BRIDAL1000.');
      setAppliedCoupon(null);
    }
    setValidatingCoupon(false);
  };

  const onSubmit = async (values: CheckoutValues) => {
    setSubmitError('');

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...values,
          paymentMethod,
          couponCode: appliedCoupon?.code ?? '',
          items: cart.map((item) => ({
            productId: item.product.id,
            quantity: item.quantity,
            selectedPurity: item.selectedPurity,
            selectedSize: item.selectedSize,
          })),
        }),
      });

      const data = (await res.json()) as { order?: OrderRecord; error?: string };
      if (res.ok && data.order) {
        const summary: OrderSummary = {
          orderNumber: data.order.orderNumber,
          createdAt: new Date(data.order.createdAt).toLocaleDateString('en-PK', {
            year: 'numeric',
            month: 'long',
            day: 'numeric',
          }),
          fullName: data.order.customerName,
          email: data.order.email,
          phone: data.order.phone,
          city: data.order.city,
          address: data.order.address,
          postalCode: data.order.postalCode,
          paymentMethod: data.order.paymentMethod,
          couponCode: data.order.couponCode,
          discountPkr: data.order.discountAmount,
          items: cart,
          subtotalPkr: data.order.subtotal,
          shippingPkr: data.order.shippingCost,
          totalPkr: data.order.total,
          status: data.order.status,
        };
        setLastOrder(summary);
        clearCart();
        router.push('/order-confirmation');
        return;
      }
    } catch {
      // Fallback for offline/static demo mode without MongoDB
    }

    // Static fallback confirmation if backend DB is unconfigured
    const summary: OrderSummary = {
      orderNumber: `ZAR-${Math.floor(1000 + Math.random() * 9000)}`,
      createdAt: new Date().toLocaleDateString('en-PK', {
        year: 'numeric',
        month: 'long',
        day: 'numeric',
      }),
      fullName: values.fullName,
      email: values.email,
      phone: values.phone,
      city: values.city,
      address: values.address,
      postalCode: values.postalCode,
      paymentMethod,
      couponCode: appliedCoupon?.code,
      discountPkr,
      items: cart,
      subtotalPkr: cartSubtotal,
      shippingPkr: shippingCost,
      totalPkr: total,
      status: 'confirmed',
    };
    setLastOrder(summary);
    clearCart();
    router.push('/order-confirmation');
  };

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="bg-[#FDF3E7] border-b border-[#EAD8C6] py-8">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 space-y-1.5">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">
            Pakistan Nationwide Dispatch
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2117]">
            Checkout
          </h1>
        </div>
      </div>

      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-12">
        {submitError && (
          <div className="mb-6 p-4 bg-red-50 border border-red-200 rounded-2xl text-sm text-red-800">
            {submitError}
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Shipping & Payment */}
          <div className="lg:col-span-7 space-y-6">
            <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-3xl p-6 sm:p-8 space-y-5 shadow-[0_10px_28px_-16px_rgba(59,33,23,0.14)]">
              <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                Shipping Details
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="fullName" className="block text-xs font-semibold text-[#3B2117]">
                    Full Name
                  </label>
                  <input
                    id="fullName"
                    type="text"
                    {...register('fullName')}
                    placeholder="e.g. Ayesha Khan"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  {errors.fullName && (
                    <p className="text-xs text-red-700">{errors.fullName.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="email" className="block text-xs font-semibold text-[#3B2117]">
                    Email Address
                  </label>
                  <input
                    id="email"
                    type="email"
                    {...register('email')}
                    placeholder="name@example.com"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  {errors.email && (
                    <p className="text-xs text-red-700">{errors.email.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="phone" className="block text-xs font-semibold text-[#3B2117]">
                    Mobile Number (Pakistan)
                  </label>
                  <input
                    id="phone"
                    type="tel"
                    {...register('phone')}
                    placeholder="+92 300 1234567"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  {errors.phone && (
                    <p className="text-xs text-red-700">{errors.phone.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="country" className="block text-xs font-semibold text-[#3B2117]">
                    Country
                  </label>
                  <input
                    id="country"
                    type="text"
                    readOnly
                    value="Pakistan"
                    className="w-full h-11 px-3.5 text-sm bg-[#F1DFD0]/60 border border-[#EAD8C6] rounded-xl text-[#7A5B4C]"
                  />
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="city" className="block text-xs font-semibold text-[#3B2117]">
                    City
                  </label>
                  <select
                    id="city"
                    {...register('city')}
                    className="w-full h-11 px-3.5 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>

                <div className="sm:col-span-2 space-y-1.5">
                  <label htmlFor="address" className="block text-xs font-semibold text-[#3B2117]">
                    Street Address
                  </label>
                  <input
                    id="address"
                    type="text"
                    {...register('address')}
                    placeholder="House number, street, sector or phase"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  {errors.address && (
                    <p className="text-xs text-red-700">{errors.address.message}</p>
                  )}
                </div>

                <div className="space-y-1.5">
                  <label htmlFor="postalCode" className="block text-xs font-semibold text-[#3B2117]">
                    Postal Code
                  </label>
                  <input
                    id="postalCode"
                    type="text"
                    {...register('postalCode')}
                    placeholder="e.g. 54660"
                    className="w-full h-11 px-3.5 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  {errors.postalCode && (
                    <p className="text-xs text-red-700">{errors.postalCode.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Payment Method */}
            <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-3xl p-6 sm:p-8 space-y-4 shadow-[0_10px_28px_-16px_rgba(59,33,23,0.14)]">
              <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                Payment Method
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {(
                  ['Cash on Delivery', 'Card Payment', 'Bank Transfer'] as OrderSummary['paymentMethod'][]
                ).map((method) => (
                  <button
                    key={method}
                    type="button"
                    onClick={() => setPaymentMethod(method)}
                    className={`p-4 text-left rounded-2xl border transition-colors cursor-pointer ${
                      paymentMethod === method
                        ? 'bg-[#5A2E1B] text-[#FFF8F1] border-[#5A2E1B]'
                        : 'bg-[#FAF4ED] text-[#3B2117] border-[#EAD8C6] hover:border-[#5A2E1B]'
                    }`}
                  >
                    <p className="text-sm font-semibold">{method}</p>
                    <p
                      className={`text-xs mt-1 ${
                        paymentMethod === method ? 'text-[#F1DFD0]' : 'text-[#7A5B4C]'
                      }`}
                    >
                      {method === 'Cash on Delivery'
                        ? 'Pay on courier arrival'
                        : method === 'Card Payment'
                        ? 'Visa / Mastercard'
                        : 'IBFT / Raast transfer'}
                    </p>
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Order Summary Sidebar */}
          <aside className="lg:col-span-5 bg-[#FFFDF9] border border-[#EAD8C6] rounded-3xl p-6 sm:p-8 space-y-6 shadow-[0_10px_28px_-16px_rgba(59,33,23,0.14)]">
            <div className="flex items-center justify-between border-b border-[#EFE3D6] pb-4">
              <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">
                Order Summary ({cart.reduce((s, i) => s + i.quantity, 0)})
              </h2>
              <Link href="/cart" className="text-xs font-semibold text-[#5A2E1B] hover:underline">
                Edit Cart
              </Link>
            </div>

            <ul className="divide-y divide-[#EFE3D6] max-h-72 overflow-y-auto pr-1">
              {cart.map((item) => (
                <li
                  key={`${item.product.id}-${item.selectedPurity}-${item.selectedSize}`}
                  className="py-3.5 flex items-center gap-3.5"
                >
                  <div className="w-16 h-16 rounded-xl overflow-hidden bg-[#F7EBDD] border border-[#EAD8C6] shrink-0">
                    <LuxuryImage src={item.product.image} alt={item.product.name} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="font-serif text-base font-semibold text-[#3B2117] truncate">
                      {item.product.name}
                    </p>
                    <p className="text-xs text-[#7A5B4C]">
                      Qty {item.quantity} · {item.selectedPurity}
                    </p>
                  </div>
                  <p className="text-sm font-bold text-[#3B2117] tabular-nums shrink-0">
                    {formatPkr(item.product.pricePkr * item.quantity)}
                  </p>
                </li>
              ))}
            </ul>

            {/* Coupon Code */}
            <div className="pt-3 border-t border-[#EFE3D6] space-y-2">
              <label className="text-xs font-bold text-[#3B2117] inline-flex items-center gap-1.5">
                <Tag className="w-3.5 h-3.5 text-[#9A7138]" />
                <span>Apply Coupon</span>
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  placeholder="Enter code (e.g. ZARZA15)"
                  className="flex-1 h-10 px-3 text-xs bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] uppercase"
                />
                <button
                  type="button"
                  disabled={validatingCoupon}
                  onClick={() => void handleApplyCoupon()}
                  className="px-4 h-10 text-xs font-semibold bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] rounded-xl transition-colors cursor-pointer"
                >
                  {validatingCoupon ? '...' : 'Apply'}
                </button>
              </div>
              {couponError && <p className="text-xs text-[#B94A3E]">{couponError}</p>}
              {appliedCoupon && (
                <p className="text-xs text-[#226A3E] font-semibold inline-flex items-center gap-1">
                  <Check className="w-3.5 h-3.5" />
                  {appliedCoupon.message}
                </p>
              )}
            </div>

            <div className="space-y-2.5 pt-3 border-t border-[#EFE3D6] text-sm">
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
                <span className="text-[#7A5B4C]">Shipping ({watchedCity})</span>
                <span className="font-semibold text-[#3B2117] tabular-nums">
                  {shippingCost === 0 ? 'Free' : formatPkr(shippingCost)}
                </span>
              </div>
              <div className="flex justify-between items-baseline pt-3 border-t border-[#EFE3D6]">
                <span className="text-base font-bold text-[#3B2117]">Total</span>
                <span className="text-xl font-bold text-[#3B2117] tabular-nums">
                  {formatPkr(total)}
                </span>
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full h-12 px-6 bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] text-sm font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
            >
              {isSubmitting ? 'Placing Order...' : 'Place Order'}
            </button>

            <p className="text-xs text-[#7A5B4C] flex items-center justify-center gap-1.5">
              <ShieldCheck className="w-4 h-4 text-[#9A7138]" />
              Dispatched in ribboned velvet keepsake packaging
            </p>
          </aside>
        </form>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#FFF8F1] flex items-center justify-center text-sm text-[#7A5B4C]">
          Loading checkout...
        </div>
      }
    >
      <CheckoutContent />
    </Suspense>
  );
}
