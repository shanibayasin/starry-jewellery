import type { Metadata } from 'next';
import { HelpArticlePage } from '@/components/help/HelpArticlePage';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Our Story | Starry Jewellery',
  description: 'Learn about the Starry Jewellery collection and how to find details for each piece.',
  path: '/our-story',
});

export default function OurStoryPage() {
  return (
    <HelpArticlePage
      title="Our Story"
      description="A guide to the Starry Jewellery collection and the information we provide as you choose a piece."
      configurationNotice="A founder history, founding date, and manufacturing-origin story have not been supplied. This page avoids presenting unverified company history as fact."
      sections={[
        {
          heading: 'Jewellery for personal style',
          paragraphs: [
            'Starry Jewellery brings together designs for everyday wear, celebrations, and wedding occasions. The catalogue is organised so you can explore individual pieces, coordinated sets, and bridal styles.',
            'Each product listing is the place to confirm the current price, available options, and what is included with that item.',
          ],
          links: [
            { label: 'Shop the current collection', href: '/shop' },
            { label: 'Explore bridal jewellery', href: '/collections/bridal-atelier' },
          ],
        },
        {
          heading: 'Choosing with confidence',
          paragraphs: [
            'Product details can differ from one design to another. Review the description and available options before checkout, and contact support if a material, size, or included-piece detail is important to your decision.',
            'Care and delivery information is available in the Help Center. Any store policy still awaiting confirmation is clearly marked in the relevant guide.',
          ],
          links: [
            { label: 'Visit the Help Center', href: '/help' },
            { label: 'Read the Jewellery Care Guide', href: '/jewellery-care' },
            { label: 'Contact Support', href: '/contact' },
          ],
        },
      ]}
    />
  );
}
