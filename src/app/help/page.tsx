import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowUpRight, BookOpen, HeartHandshake, PackageCheck, Sparkles } from 'lucide-react';
import { createPageMetadata } from '@/lib/seo';

const helpLinks = [
  {
    title: 'Frequently Asked Questions',
    description: 'Search answers about orders, payments, shipping, returns, care, and bridal jewellery.',
    href: '/faq',
    icon: BookOpen,
  },
  {
    title: 'How to Order',
    description: 'A clear guide to choosing a piece and completing checkout.',
    href: '/how-to-order',
    icon: PackageCheck,
  },
  {
    title: 'Shipping & Delivery',
    description: 'Review how delivery information is confirmed for your order.',
    href: '/shipping-returns#shipping',
    icon: ArrowUpRight,
  },
  {
    title: 'Returns & Exchanges',
    description: 'Read the current guidance before sending an item back.',
    href: '/shipping-returns#returns',
    icon: HeartHandshake,
  },
  {
    title: 'Jewellery Care Guide',
    description: 'Simple steps to help care for and store your jewellery.',
    href: '/jewellery-care',
    icon: Sparkles,
  },
  {
    title: 'Bridal Collection Guide',
    description: 'Explore styling ideas for wedding occasions and complete sets.',
    href: '/bridal-guide',
    icon: Sparkles,
  },
];

export const metadata: Metadata = createPageMetadata({
  title: 'Help Center | Starry Jewellery',
  description: 'Find Starry Jewellery FAQs, ordering help, delivery information, product care, and support.',
  path: '/help',
});

export default function HelpCenterPage() {
  return (
    <main className="min-h-screen bg-[#FFFEFC] text-[#3B2117]">
      <header className="border-b border-[#E8DFC9] bg-gradient-to-b from-[#F9F0E6] to-[#FFFEFC]">
        <div className="mx-auto max-w-[1180px] px-5 py-12 sm:px-8 sm:py-16">
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs text-[#766C5E]">
            <Link href="/" className="hover:text-[#5A2E1B]">Home</Link>
            <span aria-hidden="true">/</span>
            <span aria-current="page" className="font-semibold text-[#5A2E1B]">Help Center</span>
          </nav>
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">
            Starry Jewellery
          </p>
          <h1 className="mt-3 font-serif text-4xl font-medium leading-tight tracking-[-0.025em] text-[#30231B] sm:text-5xl">
            How Can We Help You?
          </h1>
          <p className="mt-4 max-w-2xl text-sm leading-7 text-[#746D63] sm:text-base">
            Find answers to your questions about shopping, orders, delivery and jewellery care.
          </p>
        </div>
      </header>

      <section className="mx-auto grid max-w-[1180px] gap-4 px-5 py-9 sm:grid-cols-2 sm:px-8 sm:py-12 lg:grid-cols-3">
        {helpLinks.map((item) => {
          const Icon = item.icon;
          return (
            <Link
              key={item.href}
              href={item.href}
              className="group rounded-2xl border border-[#E8DFC9] bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#C8A56E] hover:shadow-[0_18px_40px_-28px_rgba(59,33,23,0.4)]"
            >
              <div className="flex items-start justify-between gap-4">
                <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#F7F0E5] text-[#80581E]">
                  <Icon aria-hidden="true" className="h-5 w-5" />
                </span>
                <ArrowUpRight aria-hidden="true" className="h-4 w-4 text-[#A48B67] transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
              </div>
              <h2 className="mt-5 font-serif text-xl font-medium text-[#30231B]">{item.title}</h2>
              <p className="mt-2 text-sm leading-6 text-[#746D63]">{item.description}</p>
            </Link>
          );
        })}
      </section>
    </main>
  );
}
