import type { MetadataRoute } from 'next';
import { listCategories } from '@/services/categoryService';
import { listCollections } from '@/services/collectionService';
import { listProducts } from '@/services/productService';
import { SITE_URL } from '@/lib/seo';

export const dynamic = 'force-dynamic';

const staticPaths = [
  '/',
  '/shop',
  '/about',
  '/contact',
  '/blog',
  '/sale',
  '/categories',
  '/collections',
  '/help',
  '/faq',
  '/our-story',
  '/how-to-order',
  '/shipping-returns',
  '/track-order',
  '/privacy-policy',
  '/terms',
  '/jewellery-care',
  '/bridal-guide',
];

function sitemapEntry(path: string): MetadataRoute.Sitemap[number] {
  return { url: new URL(path, SITE_URL).toString() };
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const entries = staticPaths.map(sitemapEntry);
  const results = await Promise.allSettled([
    listCategories(),
    listCollections(),
    listProducts({ limit: 100 }),
  ]);

  const [categoryResult, collectionResult, productResult] = results;
  if (categoryResult.status === 'fulfilled') {
    entries.push(
      ...categoryResult.value.categories
        .filter((category) => category.isActive)
        .map((category) => sitemapEntry(`/category/${encodeURIComponent(category.slug)}`))
    );
  } else {
    console.error('Could not load categories for the sitemap.', categoryResult.reason);
  }

  if (collectionResult.status === 'fulfilled') {
    entries.push(
      ...collectionResult.value.map((collection) =>
        sitemapEntry(`/collections/${encodeURIComponent(collection.slug)}`)
      )
    );
  } else {
    console.error('Could not load collections for the sitemap.', collectionResult.reason);
  }

  if (productResult.status === 'fulfilled') {
    const firstPage = productResult.value;
    const products = [...firstPage.products];
    for (let page = 2; page <= firstPage.totalPages; page += 1) {
      try {
        const result = await listProducts({ limit: 100, page });
        products.push(...result.products);
      } catch (error) {
        console.error(`Could not load product page ${page} for the sitemap.`, error);
        break;
      }
    }
    entries.push(
      ...products
        .filter((product) => product.isActive)
        .map((product) => ({
          ...sitemapEntry(`/product/${encodeURIComponent(product.slug)}`),
          ...(product.updatedAt ? { lastModified: new Date(product.updatedAt) } : {}),
        }))
    );
  } else {
    console.error('Could not load products for the sitemap.', productResult.reason);
  }

  return [...new Map(entries.map((entry) => [entry.url, entry])).values()];
}
