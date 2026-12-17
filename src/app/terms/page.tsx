import type { Metadata } from 'next';
import { HelpArticlePage } from '@/components/help/HelpArticlePage';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Terms & Conditions | Starry Jewellery',
  description: 'Review the purchase and website terms for Starry Jewellery.',
  path: '/terms',
});

export default function TermsPage() {
  return (
    <HelpArticlePage
      title="Terms & Conditions"
      description="A plain-language starting point for using the Starry Jewellery website and placing an order."
      configurationNotice="These draft terms are not legal advice or a complete contract. The store owner must review and configure sale, cancellation, warranty, liability, and governing-law terms before publication."
      sections={[
        {
          heading: 'Product information and availability',
          paragraphs: [
            'Product descriptions, images, prices, and options are provided on their product pages. Availability and prices may change; review the final order summary before submitting checkout.',
            'If a product detail is unclear or important to your purchase, contact support before ordering.',
          ],
          links: [
            { label: 'Shop jewellery', href: '/shop' },
            { label: 'Contact Support', href: '/contact' },
          ],
        },
        {
          heading: 'Placing an order',
          paragraphs: [
            'Submitting checkout sends an order request with the items and delivery details you selected. Keep the confirmation information and contact support if you need help with an order.',
          ],
          links: [
            { label: 'How to Order', href: '/how-to-order' },
            { label: 'Track Your Order', href: '/track-order' },
          ],
        },
        {
          heading: 'Policies and updates',
          paragraphs: [
            'Delivery, return, exchange, and payment terms should be read alongside these terms. Where a policy is marked as awaiting configuration, contact support for confirmation before relying on it.',
          ],
          links: [
            { label: 'Shipping & Delivery Policy', href: '/shipping-returns#shipping' },
            { label: 'Return & Exchange Policy', href: '/shipping-returns#returns' },
            { label: 'Privacy Policy', href: '/privacy-policy' },
          ],
        },
      ]}
    />
  );
}
