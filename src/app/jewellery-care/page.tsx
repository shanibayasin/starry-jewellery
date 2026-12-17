import type { Metadata } from 'next';
import { HelpArticlePage } from '@/components/help/HelpArticlePage';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Jewellery Care Guide | Starry Jewellery',
  description: 'Practical guidance for wearing, cleaning, and storing jewellery.',
  path: '/jewellery-care',
});

export default function JewelleryCarePage() {
  return (
    <HelpArticlePage
      title="Jewellery Care Guide"
      description="Simple handling and storage habits can help keep your jewellery looking its best. Always follow care details listed for the individual piece."
      sections={[
        {
          heading: 'Before and after wearing',
          paragraphs: [
            'Put jewellery on after applying perfume, lotion, hairspray, or cosmetics. Remove pieces before bathing, swimming, exercising, or using household cleaning products unless the product page specifically states otherwise.',
            'After wearing, gently wipe the piece with a soft, clean, dry cloth. Do not use abrasive cleaners or polishing chemicals unless the product instructions recommend them.',
          ],
        },
        {
          heading: 'Store pieces separately',
          bullets: [
            'Keep jewellery in a dry place, away from direct moisture and heat.',
            'Store each piece separately in a soft pouch or lined compartment to reduce scratches and tangling.',
            'Fasten chains before storing them so they are less likely to knot.',
          ],
        },
        {
          heading: 'Check the product details',
          paragraphs: [
            'Materials, finishes, and care needs differ by design. Do not assume a piece is hypoallergenic, waterproof, or suitable for continuous wear unless that property is explicitly stated on its product page.',
          ],
          links: [
            { label: 'Shop jewellery', href: '/shop' },
            { label: 'Ask support about a piece', href: '/contact' },
          ],
        },
      ]}
    />
  );
}
