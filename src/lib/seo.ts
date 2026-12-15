import type { Metadata } from 'next';

const configuredSiteUrl =
  process.env.NEXT_PUBLIC_SITE_URL?.trim() ||
  process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim() ||
  'https://starry-jewellery.vercel.app';

export const SITE_DESCRIPTION =
  'Shop bridal sets, earrings, necklaces, rings, bangles and chains at starry. Discover thoughtfully designed jewellery for every style, delivered across Pakistan.';

export const SITE_URL = new URL(
  /^https?:\/\//i.test(configuredSiteUrl) ? configuredSiteUrl : `https://${configuredSiteUrl}`
);

const DEFAULT_OG_IMAGE = '/images/starry_hero_bridal_1796748249334.jpg';

export function createPageMetadata({
  title,
  description,
  path,
  image = DEFAULT_OG_IMAGE,
  productPrice,
}: {
  title: string;
  description: string;
  path: string;
  image?: string;
  productPrice?: number;
}): Metadata {
  const canonical = new URL(path, SITE_URL).toString();
  const imageUrl = new URL(image, SITE_URL).toString();

  return {
    title,
    description,
    alternates: { canonical },
    openGraph: {
      title,
      description,
      url: canonical,
      type: 'website',
      images: [imageUrl],
    },
    twitter: {
      card: 'summary_large_image',
      title,
      description,
      images: [imageUrl],
    },
    ...(productPrice === undefined
      ? {}
      : {
          other: {
            'product:price:amount': String(productPrice),
            'product:price:currency': 'PKR',
          },
        }),
  };
}

export const noIndexMetadata: Metadata = {
  robots: { index: false, follow: false },
};
