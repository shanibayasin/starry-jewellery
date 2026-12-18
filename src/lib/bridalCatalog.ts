export const BRIDAL_ROOT_COLLECTION_SLUG = 'bridal-atelier';

export const BRIDAL_JEWELLERY_TYPES = [
  { slug: 'bridal-necklace-sets', label: 'Bridal Necklace Sets' },
  { slug: 'bridal-earrings', label: 'Bridal Earrings' },
  { slug: 'bridal-bracelets', label: 'Bridal Bracelets' },
  { slug: 'bridal-bangles', label: 'Bridal Bangles' },
  { slug: 'bridal-rings', label: 'Bridal Rings' },
  { slug: 'bridal-maang-tikka', label: 'Bridal Maang Tikka' },
  { slug: 'bridal-matha-patti', label: 'Bridal Matha Patti' },
  { slug: 'bridal-hand-jewellery', label: 'Bridal Hand Jewellery' },
  { slug: 'complete-bridal-sets', label: 'Complete Bridal Sets' },
  { slug: 'bridal-pendants', label: 'Bridal Pendants' },
] as const;

const BRIDAL_JEWELLERY_TYPE_ALIASES: Record<string, readonly string[]> = {
  'bridal-necklace-sets': [
    'bridal-jewelry-sets',
    'bridal-necklaces',
    'jewelry-gift-sets',
    'jewelry-sets',
    'necklaces',
    'choker-necklaces',
    'pearl-necklaces',
    'statement-necklaces',
  ],
  'bridal-earrings': ['earrings', 'drop-earrings', 'chandbali', 'jhumkas', 'pearl-earrings'],
  'bridal-bracelets': ['bracelets'],
  'bridal-bangles': ['bangles'],
  'bridal-rings': [
    'rings',
    'engagement-rings',
    'cocktail-rings',
    'solitaire-rings',
    'wedding-rings',
  ],
  'bridal-maang-tikka': ['bridal-hair-accessories', 'hair-accessories', 'hair-jewelry'],
  'bridal-matha-patti': ['bridal-hair-accessories', 'hair-accessories', 'hair-jewelry'],
  'bridal-hand-jewellery': ['hand-jewelry', 'hand-jewellery', 'hath-phool'],
  'complete-bridal-sets': ['bridal-jewelry-sets', 'jewelry-gift-sets', 'jewelry-sets'],
  'bridal-pendants': ['pendant-necklaces'],
};

export function hasBridalJewelleryType(
  product: {
    category?: string;
    secondaryCategories?: readonly string[];
    jewelleryTypes?: readonly string[];
  },
  type: string
): boolean {
  const assignedTypes = new Set([
    ...(product.category ? [product.category] : []),
    ...(product.secondaryCategories ?? []),
    ...(product.jewelleryTypes ?? []),
  ]);
  return [type, ...(BRIDAL_JEWELLERY_TYPE_ALIASES[type] ?? [])].some((slug) =>
    assignedTypes.has(slug)
  );
}

export function hasBridalWeddingOccasion(
  product: {
    id?: string;
    collection?: string;
    collectionSlug?: string;
    collectionSlugs?: readonly string[];
    weddingEvents?: readonly string[];
  },
  occasion: string,
  collectionProductIds: readonly string[] = []
): boolean {
  return (
    product.weddingEvents?.includes(occasion) === true ||
    product.collection === occasion ||
    product.collectionSlug === occasion ||
    product.collectionSlugs?.includes(occasion) === true ||
    (product.id !== undefined && collectionProductIds.includes(product.id))
  );
}

export function hasBridalJewelleryStyle(
  product: { bridalStyles?: readonly string[] },
  style: string
): boolean {
  return product.bridalStyles?.includes(style) === true;
}

export function isBridalCategorySlug(slug: string): boolean {
  return slug === 'bridal' || slug.startsWith('bridal-') || slug === 'complete-bridal-sets';
}

export function isBridalCategoryRecord(category: object): boolean {
  const record = category as { slug?: unknown; isBridalCategory?: unknown };
  return (
    record.isBridalCategory === true ||
    (typeof record.slug === 'string' && isBridalCategorySlug(record.slug))
  );
}

export function hasBridalProductAssignment(product: {
  collectionSlug?: unknown;
  collectionSlugs?: unknown;
}): boolean {
  return (
    product.collectionSlug === BRIDAL_ROOT_COLLECTION_SLUG ||
    (Array.isArray(product.collectionSlugs) &&
      product.collectionSlugs.includes(BRIDAL_ROOT_COLLECTION_SLUG))
  );
}
