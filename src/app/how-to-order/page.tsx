import type { Metadata } from 'next';
import { HelpArticlePage } from '@/components/help/HelpArticlePage';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'How to Order | Starry Jewellery',
  description: 'Follow the steps to select jewellery, place an order, and check its status.',
  path: '/how-to-order',
});

export default function HowToOrderPage() {
  return (
    <HelpArticlePage
      title="How to Order"
      description="Follow these steps to choose a piece and submit your order through the Starry Jewellery website."
      sections={[
        {
          heading: '1. Choose your jewellery',
          paragraphs: [
            'Browse the shop or a collection, open the product page, and review its description, price, images, and available options. Add the item to your bag when you are ready.',
          ],
          links: [{ label: 'Shop jewellery', href: '/shop' }],
        },
        {
          heading: '2. Review your bag',
          paragraphs: [
            'Check that each item and any selected options are correct. Update quantities or remove items before continuing to checkout.',
          ],
          links: [{ label: 'View your bag', href: '/cart' }],
        },
        {
          heading: '3. Enter delivery details',
          paragraphs: [
            'Checkout asks for your name, email, phone number, city, address, and postal code. Enter details that the courier can use to reach you.',
          ],
          links: [{ label: 'Continue to checkout', href: '/checkout' }],
        },
        {
          heading: '4. Select payment and submit',
          paragraphs: [
            'Choose from the payment methods displayed at checkout and review the item total, delivery charge, and final amount before submitting your order.',
            'A confirmation page appears after a successful order submission. Keep the order number for support requests.',
          ],
          links: [
            { label: 'Review payment and delivery information', href: '/shipping-returns#shipping' },
            { label: 'Track Your Order', href: '/track-order' },
          ],
        },
        {
          heading: 'Ordering without an account',
          paragraphs: [
            'The checkout form can be completed without signing in. Orders placed without an account may not appear in the account order list; keep the confirmation details and contact support if you need help.',
          ],
          links: [
            { label: 'Create an Account', href: '/sign-up' },
            { label: 'Contact Support', href: '/contact' },
          ],
        },
      ]}
    />
  );
}
