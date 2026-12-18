import type { Product } from '@/types/store';

export function normalizeCollectionAssignments(
  primary: string | null | undefined,
  assignments: readonly string[] = []
): string[] {
  return [
    ...new Set(
      [primary, ...assignments]
        .filter((slug): slug is string => typeof slug === 'string' && slug.trim().length > 0)
        .map((slug) => slug.trim().toLowerCase())
    ),
  ];
}

export function productBelongsToCollection(
  product: Pick<Product, 'collection' | 'collectionSlugs' | 'weddingEvents'>,
  slug: string
): boolean {
  return (
    product.collection === slug ||
    product.collectionSlugs?.includes(slug) === true ||
    product.weddingEvents?.includes(slug) === true
  );
}
