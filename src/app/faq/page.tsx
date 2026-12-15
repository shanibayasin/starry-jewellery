import type { Metadata } from 'next';
import Link from 'next/link';
import { createPageMetadata } from '@/lib/seo';

const faqs = [
  {
    question: 'How do I place an order?',
    answer: 'Add your chosen pieces to the cart, enter your delivery details at checkout, and review the order total before submitting.',
  },
  {
    question: 'Which payment methods are available?',
    answer: 'Available payment methods are shown during checkout and may vary by order and location.',
  },
  {
    question: 'How can I check my order status?',
    answer: 'Sign in with the account used for your purchase and visit the Track Order page to see your order history and latest status.',
  },
  {
    question: 'How do I choose a size?',
    answer: 'Product pages list available sizes and options. For help with sizing or a specific piece, contact the concierge before ordering.',
  },
  {
    question: 'Where can I find shipping and returns information?',
    answer: 'See the Shipping & Returns page for delivery information and instructions for contacting the concierge about a return request.',
  },
];

export function generateMetadata(): Metadata {
  return createPageMetadata({
    title: 'Frequently Asked Questions | starry Jewellery',
    description: 'Find answers about ordering, payments, sizing, order tracking and jewellery delivery.',
    path: '/faq',
  });
}

export default function FAQPage() {
  return (
    <main className="min-h-screen bg-[#FFF8F1]">
      <header className="border-b border-[#EAD8C6] bg-[#FDF3E7] py-12">
        <div className="mx-auto max-w-4xl space-y-3 px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">Customer care</p>
          <h1 className="font-serif text-4xl font-semibold text-[#3B2117]">Frequently Asked Questions</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#7A5B4C]">
            Helpful information about shopping with starry.
          </p>
        </div>
      </header>
      <div className="mx-auto max-w-4xl space-y-3 px-4 py-10 sm:px-6">
        {faqs.map((faq) => (
          <details key={faq.question} className="rounded-xl border border-[#EAD8C6] bg-white p-5">
            <summary className="cursor-pointer font-semibold text-[#3B2117]">{faq.question}</summary>
            <p className="mt-3 text-sm leading-relaxed text-[#7A5B4C]">{faq.answer}</p>
          </details>
        ))}
        <p className="pt-4 text-sm text-[#7A5B4C]">
          Still need help? <Link href="/contact" className="font-semibold underline">Contact the concierge</Link>.
        </p>
      </div>
    </main>
  );
}
