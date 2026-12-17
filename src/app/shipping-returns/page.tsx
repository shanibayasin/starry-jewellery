import type { Metadata } from 'next';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Shipping & Delivery Policy | Starry Jewellery',
    description:
      'Review current delivery guidance and the return and exchange information available for Starry Jewellery orders.',
    path: '/shipping-returns',
  });
}

export default function ShippingReturnsPage() {
  return (
    <main className="min-h-screen bg-[#FFFEFC] text-[#3B2117]">
      <header className="border-b border-[#E8DFC9] bg-gradient-to-b from-[#F9F0E6] to-[#FFFEFC]">
        <div className="mx-auto max-w-[1080px] px-5 pb-10 pt-7 sm:px-8 sm:pb-14 sm:pt-10">
          <nav aria-label="Breadcrumb" className="mb-8 flex flex-wrap items-center gap-2 text-xs text-[#766C5E]">
            <Link href="/" className="hover:text-[#5A2E1B]">Home</Link>
            <span aria-hidden="true">/</span>
            <Link href="/help" className="hover:text-[#5A2E1B]">Help Center</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#5A2E1B]">Shipping &amp; Delivery</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">Customer care</p>
          <h1 className="mt-3 font-serif text-4xl font-medium text-[#30231B] sm:text-5xl">
            Shipping &amp; Delivery Policy
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#746D63] sm:text-base">
            Review the delivery amount in your checkout summary and ask support to confirm any
            delivery detail that is not shown for your order.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-[1080px] space-y-5 px-5 py-9 sm:px-8 sm:py-12">
        <aside className="rounded-xl border border-[#D8B878]/55 bg-[#FBF4E6] px-5 py-4 text-sm leading-6 text-[#6A4D21]">
          <strong className="font-semibold">Store configuration required: </strong>
          Guaranteed delivery windows, delivery zones, and a complete rate table have not been
          confirmed in the published policy. The final charge displayed in checkout is the amount
          currently applied to your order.
        </aside>

        <section id="shipping" className="scroll-mt-24 rounded-2xl border border-[#E8DFC9] bg-white px-5 py-6 sm:px-8 sm:py-8">
          <h2 className="font-serif text-2xl font-medium text-[#30231B] sm:text-[28px]">Shipping &amp; Delivery</h2>
          <p className="mt-4 text-sm leading-7 text-[#665B4E] sm:text-[15px]">
            Checkout currently asks you to choose a Pakistani city and enter a complete delivery
            address. International destinations are not available through the current checkout
            flow. If your city is not listed, contact support before placing an order.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#665B4E] sm:text-[15px]">
            Review the shipping amount shown with your order total before submitting. A guaranteed
            delivery timeline and full city-by-city rate policy are awaiting store configuration;
            do not rely on an estimate unless it has been confirmed for your order.
          </p>
          <div className="mt-5 flex flex-wrap gap-x-5 gap-y-2">
            <Link href="/checkout" className="text-sm font-semibold text-[#80581E] underline underline-offset-4">Review checkout options →</Link>
            <Link href="/track-order" className="text-sm font-semibold text-[#80581E] underline underline-offset-4">Track Your Order →</Link>
            <Link href="/contact" className="text-sm font-semibold text-[#80581E] underline underline-offset-4">Ask Support →</Link>
          </div>
        </section>

        <section id="returns" className="scroll-mt-24 rounded-2xl border border-[#E8DFC9] bg-white px-5 py-6 sm:px-8 sm:py-8">
          <h2 className="font-serif text-2xl font-medium text-[#30231B] sm:text-[28px]">Return &amp; Exchange Policy</h2>
          <p className="mt-4 text-sm leading-7 text-[#665B4E] sm:text-[15px]">
            A return window, exchange eligibility rules, and customised-item terms have not been
            configured in the published policy. Contact support with your order number and item
            details before sending an item back; the team must confirm the available option for
            your order.
          </p>
          <p className="mt-3 text-sm leading-7 text-[#665B4E] sm:text-[15px]">
            If an item appears damaged or incorrect, stop using it and contact support promptly.
            Include clear photos of the item and packaging so the team can review your request.
          </p>
          <Link href="/contact" className="mt-5 inline-flex min-h-11 items-center rounded-full bg-[#5A2E1B] px-5 text-sm font-semibold text-white hover:bg-[#3B2117]">
            Contact Support
          </Link>
        </section>

        <p className="text-sm text-[#746D63]">
          More questions? Visit the <Link href="/faq" className="font-semibold text-[#80581E] underline underline-offset-4">Help Center FAQs</Link>.
        </p>
      </div>
    </main>
  );
}
