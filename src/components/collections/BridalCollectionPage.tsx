import { BridalCollectionBrowser } from '@/app/collections/bridal/BridalCollectionBrowser';
import { BRIDAL_ROOT_COLLECTION } from '@/data/bridalCollections';
import { listCategories } from '@/services/categoryService';
import { listCollections, getActiveCollectionBySlug } from '@/services/collectionService';
import { listProducts } from '@/services/productService';

export default async function BridalCollectionPage() {
  const productQuery = {
    collection: BRIDAL_ROOT_COLLECTION.slug,
    scope: 'bridal' as const,
    limit: 100,
    sort: 'newest' as const,
  };
  const [collections, rootCollection, firstProductPage, categoryResult] = await Promise.all([
    listCollections(false, 'bridal'),
    getActiveCollectionBySlug(BRIDAL_ROOT_COLLECTION.slug),
    listProducts(productQuery),
    listCategories({ scope: 'bridal' }),
  ]);
  const remainingProductPages =
    firstProductPage.source === 'mongodb' && firstProductPage.totalPages > 1
      ? await Promise.all(
          Array.from({ length: firstProductPage.totalPages - 1 }, (_, index) =>
            listProducts({ ...productQuery, page: index + 2 })
          )
        )
      : [];
  const productPages = [firstProductPage, ...remainingProductPages];
  const liveCatalogAvailable = productPages.every((page) => page.source === 'mongodb');
  const initialProducts = liveCatalogAvailable
    ? productPages.flatMap((page) => page.products)
    : [];
  const bridalCollections = collections.filter(
    (collection) => collection.slug !== BRIDAL_ROOT_COLLECTION.slug
  );
  const banner = rootCollection ?? {
    image: BRIDAL_ROOT_COLLECTION.image,
    name: BRIDAL_ROOT_COLLECTION.name,
    description: BRIDAL_ROOT_COLLECTION.description,
  };

  return (
    <div className="min-h-screen bg-[#FFF8F1]">
      <BridalCollectionBrowser
        collections={bridalCollections}
        styles={categoryResult.categories.filter(
          (category) => category.isJewelleryStyle && category.isActive
        )}
        rootSlug={BRIDAL_ROOT_COLLECTION.slug}
        initialProducts={initialProducts}
        banner={banner}
        catalogError={
          liveCatalogAvailable
            ? undefined
            : 'The live Bridal product catalogue is not currently connected to MongoDB.'
        }
      />
    </div>
  );
}
