import type { Metadata } from 'next';
import { HelpArticlePage } from '@/components/help/HelpArticlePage';
import { createPageMetadata } from '@/lib/seo';

export const metadata: Metadata = createPageMetadata({
  title: 'Privacy Policy | Starry Jewellery',
  description: 'Read the Starry Jewellery privacy information and contact us with questions.',
  path: '/privacy-policy',
});

export default function PrivacyPolicyPage() {
  return (
    <HelpArticlePage
      title="Privacy Policy"
      description="Important information about personal details submitted while browsing, checking out, or contacting Starry Jewellery."
      configurationNotice="This starter privacy notice is not a reviewed legal policy. The store owner must confirm the data controller, retention periods, processors, and applicable legal terms before publication."
      sections={[
        {
          heading: 'Information used for orders',
          paragraphs: [
            'The checkout form requests contact and delivery details needed to submit an order. Account information is used to provide sign-in and account features when you choose to create an account.',
            'Do not send payment-card details or passwords through a support message.',
          ],
        },
        {
          heading: 'How information is handled',
          paragraphs: [
            'Order and account information is processed by the website to provide the requested store functions. The exact retention periods, service providers, and deletion process require confirmation by the store owner.',
          ],
        },
        {
          heading: 'Your questions',
          paragraphs: [
            'For a privacy question or request, contact Starry Jewellery through the Contact Us page. The store owner should add the verified privacy contact and response process before launch.',
          ],
          links: [{ label: 'Contact Support', href: '/contact' }],
        },
      ]}
    />
  );
}
