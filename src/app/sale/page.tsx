import { cache } from 'react';
import type { Metadata } from 'next';
import { PromotionalCollectionPage } from '@/components/collections/PromotionalCollectionPage';
import { getCurrentSaleCampaign } from '@/services/saleCampaignService';
import { createPageMetadata } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const loadCampaign = cache(() => getCurrentSaleCampaign());

export async function generateMetadata(): Promise<Metadata> {
  const campaign = await loadCampaign();
  return createPageMetadata({
    title: campaign
      ? `${campaign.title} | starry Jewellery`
      : 'Jewellery Offers & Sale | starry Jewellery',
    description: campaign
      ? `${campaign.discountText} Shop the current starry Jewellery campaign.`
      : 'Explore current offers on jewellery for women and men at starry.',
    path: '/sale',
  });
}

export default async function SalePage() {
  const campaign = await loadCampaign();
  return <PromotionalCollectionPage kind="sale" saleCampaign={campaign} />;
}
