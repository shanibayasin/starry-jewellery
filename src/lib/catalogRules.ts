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

export const MENS_JEWELRY_CATEGORY_SLUGS = [
  'mens-jewellery',
  'chains',
  'mens-rings',
  'mens-bracelets',
  'pendants',
  'cufflinks',
  'mens-kada',
] as const;

export const STOREFRONT_JEWELRY_GENDERS = ['Women', 'Men', 'Unisex', 'Girls'] as const;

const womensJewelryCategorySlugs = new Set<string>(WOMENS_JEWELRY_CATEGORY_SLUGS);
const mensJewelryCategorySlugs = new Set<string>(MENS_JEWELRY_CATEGORY_SLUGS);
const storefrontJewelryCategorySlugs = new Set<string>([
  ...WOMENS_JEWELRY_CATEGORY_SLUGS,
  ...MENS_JEWELRY_CATEGORY_SLUGS,
]);

export function isWomensJewelryCategorySlug(slug: string | null | undefined): boolean {
  return typeof slug === 'string' && womensJewelryCategorySlugs.has(slug);
}

export function isMensJewelryCategorySlug(slug: string | null | undefined): boolean {
  return typeof slug === 'string' && mensJewelryCategorySlugs.has(slug);
}

export function isStorefrontJewelryCategorySlug(slug: string | null | undefined): boolean {
  return typeof slug === 'string' && storefrontJewelryCategorySlugs.has(slug);
}

export function isCategoryAudienceCompatible(
  gender: string | null | undefined,
  audience: string | null | undefined
): boolean {
  if (gender === 'Unisex') return audience === 'Women' || audience === 'Men';
  if (gender === 'Women' || gender === 'Girls') return audience === 'Women';
  return gender === 'Men' && audience === 'Men';
}

export function matchesStorefrontGenderFilter(
  productGender: string | null | undefined,
  filter: string | null | undefined
): boolean {
  if (!filter || filter === 'all') {
    return STOREFRONT_JEWELRY_GENDERS.includes(
      productGender as (typeof STOREFRONT_JEWELRY_GENDERS)[number]
    );
  }
  const normalizedFilter = filter.toLowerCase();
  if (normalizedFilter === 'women') {
    return productGender === 'Women' || productGender === 'Girls' || productGender === 'Unisex';
  }
  if (normalizedFilter === 'men') {
    return productGender === 'Men' || productGender === 'Unisex';
  }
  if (normalizedFilter === 'unisex') return productGender === 'Unisex';
  return false;
}

export function isStorefrontJewelryProduct(
  gender: string | null | undefined,
  categorySlug: string | null | undefined,
  additionalCategorySlugs: ReadonlySet<string> = new Set()
): boolean {
  if (!STOREFRONT_JEWELRY_GENDERS.includes(gender as (typeof STOREFRONT_JEWELRY_GENDERS)[number])) {
    return false;
  }
  if (typeof categorySlug !== 'string') return false;
  if (additionalCategorySlugs.has(categorySlug)) return true;

  if (gender === 'Men') return isMensJewelryCategorySlug(categorySlug);
  if (gender === 'Unisex') return isStorefrontJewelryCategorySlug(categorySlug);
  return isWomensJewelryCategorySlug(categorySlug);
}

export async function getActiveStorefrontJewelryCategorySlugs(
  Category: {
    distinct: (field: string, filter: Record<string, unknown>) => Promise<unknown[]>;
  },
  audiences: Array<'Women' | 'Men'> = ['Women', 'Men']
): Promise<string[]> {
  const slugs = await Category.distinct('slug', {
    isActive: true,
    audience: { $in: audiences },
  });
  return slugs.filter((slug): slug is string => typeof slug === 'string');
}
