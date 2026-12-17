import type { Metadata } from 'next';
import { HelpArticlePage } from '@/components/help/HelpArticlePage';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Bridal Collection Guide | Starry Jewellery',
  description: 'Explore bridal jewellery and review product details for wedding occasions.',
  path: '/bridal-guide',
});

export default function BridalGuidePage() {
  return (
    <HelpArticlePage
      title="Bridal Collection Guide"
      description="Explore the Starry Jewellery bridal collection and use the details on each product page to choose pieces for your wedding look."
      sections={[
        {
          heading: 'Choose around your outfit',
          paragraphs: [
            'Consider your neckline, embroidery, dupatta placement, hairstyle, and the length of your event before choosing a necklace or earrings. Product photos and measurements can help you compare styles.',
            'For Nikkah, Mehndi, Barat, or Walima, choose pieces that work with the outfit and the way you plan to wear it. These are styling suggestions, not rules.',
          ],
          links: [{ label: 'Explore the Bridal Collection', href: '/collections/bridal-atelier' }],
        },
        {
          heading: 'Check what is included',
          paragraphs: [
            'Some listings are sets and others are individual pieces. Read the product description to confirm which necklace, earrings, or accessories are included before ordering.',
          ],
          links: [
            { label: 'Browse jewellery sets', href: '/category/jewelry-sets' },
            { label: 'Shop all jewellery', href: '/shop' },
          ],
        },
        {
          heading: 'Confirm important details early',
          paragraphs: [
            'Check available sizes, product materials, delivery estimates, and return or exchange terms before ordering for an event. Contact support if an important detail is missing; delivery and exchange commitments should be confirmed by the store.',
          ],
          links: [
            { label: 'Shipping & Delivery Policy', href: '/shipping-returns#shipping' },
            { label: 'Return & Exchange Policy', href: '/shipping-returns#returns' },
            { label: 'Contact Support', href: '/contact' },
          ],
        },
      ]}
    />
  );
}
