import type { Metadata } from 'next';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Shipping & Returns | starry Jewellery',
    description: 'Review delivery information and learn how to contact starry about a return request.',
    path: '/shipping-returns',
  });
}

export default function ShippingReturnsPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F1]">
      <header className="border-b border-[#EAD8C6] bg-[#FDF3E7] py-12">
        <div className="mx-auto max-w-4xl space-y-3 px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">Customer care</p>
          <h1 className="font-serif text-4xl font-semibold text-[#3B2117]">Shipping &amp; Returns</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#7A5B4C]">
            Order-specific delivery fees and options are shown at checkout before you place your order.
          </p>
        </div>
      </header>
      <div className="mx-auto grid max-w-4xl gap-5 px-4 py-10 sm:px-6">
        <section className="rounded-xl border border-[#EAD8C6] bg-white p-6">
          <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">Shipping</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#7A5B4C]">
            Confirm your delivery address and review the shipping amount displayed at checkout.
            Order status is available on the <Link href="/track-order" className="font-semibold underline">Track Order</Link> page
            after signing in with the account used to place the order.
          </p>
        </section>
        <section className="rounded-xl border border-[#EAD8C6] bg-white p-6">
          <h2 className="font-serif text-2xl font-semibold text-[#3B2117]">Returns</h2>
          <p className="mt-3 text-sm leading-relaxed text-[#7A5B4C]">
            To ask about returning an order, contact the concierge with your order number and details
            of the item. The team will confirm the applicable return options for that purchase.
          </p>
          <Link href="/contact" className="mt-4 inline-block text-sm font-semibold text-[#5A2E1B] underline">
            Contact the concierge
          </Link>
        </section>
      </div>
    </main>
  );
}
