import { INITIAL_ADMIN_CATEGORIES } from '@/data/adminMockData';
import type { CategoryInfo } from '@/types/store';

const LEGACY_CATEGORY_SLUGS = new Map(
  INITIAL_ADMIN_CATEGORIES.map((category) => [category.id, category.slug])
);

type SelectableCategory = Pick<CategoryInfo, 'id' | 'slug'>;

export function migrateFeaturedCategoryIds(categoryIds: string[]): string[] {
  return [...new Set(categoryIds.map((id) => LEGACY_CATEGORY_SLUGS.get(id) ?? id))];
}

export function isCategoryFeatured(
  category: SelectableCategory,
  featuredCategoryIds: readonly string[]
): boolean {
  return featuredCategoryIds.some(
    (id) =>
      id === category.id ||
      id === category.slug ||
      LEGACY_CATEGORY_SLUGS.get(id) === category.slug
  );
}

export function toggleFeaturedCategory(
  category: SelectableCategory,
  featuredCategoryIds: readonly string[]
): string[] {
  const isSelected = isCategoryFeatured(category, featuredCategoryIds);
  const retainedIds = featuredCategoryIds.filter(
    (id) =>
      id !== category.id &&
      id !== category.slug &&
      LEGACY_CATEGORY_SLUGS.get(id) !== category.slug
  );

  return isSelected ? retainedIds : [...retainedIds, category.id ?? category.slug];
}

export function removeFeaturedCategory(
  category: SelectableCategory,
  featuredCategoryIds: readonly string[]
): string[] {
  return featuredCategoryIds.filter(
    (id) =>
      id !== category.id &&
      id !== category.slug &&
      LEGACY_CATEGORY_SLUGS.get(id) !== category.slug
  );
}
