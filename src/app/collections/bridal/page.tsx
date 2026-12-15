import { permanentRedirect } from 'next/navigation';

export const dynamic = 'force-dynamic';

export default function BridalCollectionPage() {
  permanentRedirect('/collections/bridal-atelier');
}
