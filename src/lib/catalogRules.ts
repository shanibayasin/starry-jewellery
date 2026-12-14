export const WOMENS_JEWELRY_CATEGORY_SLUGS = [
  'jewelry',
  'womens-jewellery',
  'earrings',
  'necklaces',
  'rings',
  'bracelets',
  'bangles',
  'anklets',
  'nose-pins',
  'jewelry-sets',
  'bridal-jewelry-sets',
  'jewelry-gift-sets',
  'hair-jewelry',
  'brooches',
  'stud-earrings',
  'hoop-earrings',
  'drop-earrings',
  'jhumkas',
  'chandbali',
  'ear-cuffs',
  'pearl-earrings',
  'bridal-earrings',
  'pendant-necklaces',
  'chain-necklaces',
  'choker-necklaces',
  'pearl-necklaces',
  'statement-necklaces',
  'bridal-necklaces',
  'engagement-rings',
  'wedding-rings',
  'solitaire-rings',
  'couple-rings',
  'promise-rings',
  'cocktail-rings',
  'stackable-rings',
  'adjustable-rings',
  'chain-bracelets',
  'charm-bracelets',
  'pearl-bracelets',
  'tennis-bracelets',
  'cuff-bracelets',
  'gold-plated-bangles',
  'bridal-bangles',
  'stone-bangles',
  'kada',
  'hair-clips',
  'hair-pins',
  'maang-tikka',
  'matha-patti',
  'bridal-hair-accessories',
] as const;

export const STOREFRONT_JEWELRY_GENDERS = ['Women', 'Girls'] as const;

const womensJewelryCategorySlugs = new Set<string>(WOMENS_JEWELRY_CATEGORY_SLUGS);

export function isWomensJewelryCategorySlug(slug: string | null | undefined): boolean {
  return typeof slug === 'string' && womensJewelryCategorySlugs.has(slug);
}

export function isWomensJewelryProduct(
  gender: string | null | undefined,
  categorySlug: string | null | undefined
): boolean {
  return gender === 'Women' && isWomensJewelryCategorySlug(categorySlug);
}

export function isStorefrontJewelryProduct(
  gender: string | null | undefined,
  categorySlug: string | null | undefined,
  additionalCategorySlugs: ReadonlySet<string> = new Set()
): boolean {
  return (
    (gender === 'Women' || gender === 'Girls') &&
    (isWomensJewelryCategorySlug(categorySlug) ||
      (typeof categorySlug === 'string' && additionalCategorySlugs.has(categorySlug)))
  );
}

export async function getActiveWomensJewelryCategorySlugs(
  Category: {
    distinct: (field: string, filter: Record<string, unknown>) => Promise<unknown[]>;
  }
): Promise<string[]> {
  const slugs = await Category.distinct('slug', {
    isActive: true,
    audience: 'Women',
  });
  return slugs.filter((slug): slug is string => typeof slug === 'string');
}
