const PRODUCT_UPDATE_FIELDS = [
  'name',
  'description',
  'shortDescription',
  'gender',
  'productType',
  'price',
  'discountPrice',
  'images',
  'sku',
  'stock',
  'material',
  'weight',
  'purityOptions',
  'sizeOptions',
  'craftsmanshipNotes',
  'featured',
  'isFeatured',
  'isNewArrival',
  'newArrivalUntil',
  'isActive',
  'tag',
  'subcategory',
  'subcategories',
  'jewelleryTypes',
  'bridalStyles',
  'weddingEvents',
  'colors',
  'occasions',
  'collectionSlug',
  'collectionSlugs',
  'cloudinaryPublicIds',
  'isBestSeller',
  'showOnHomepage',
] as const;

export function buildProductUpdateFields(input: Record<string, unknown>): Record<string, unknown> {
  const updates: Record<string, unknown> = {};

  for (const key of PRODUCT_UPDATE_FIELDS) {
    if (input[key] !== undefined) {
      updates[key] = input[key];
    }
  }

  return updates;
}

export function createMongoSetUpdate(
  updates: Record<string, unknown>
): { $set: Record<string, unknown> } {
  return { $set: updates };
}
