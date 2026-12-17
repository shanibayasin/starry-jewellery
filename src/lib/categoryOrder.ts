export interface CategoryOrderable {
  _id: unknown;
  sortOrder?: number | null;
  menuOrder?: number | null;
  createdAt?: Date | string | null;
}

export function normalizeCategoryOrder<T extends CategoryOrderable>(
  categories: readonly T[],
  preferredId?: string,
  targetOrder?: number
): Array<{ category: T; sortOrder: number }> {
  const orderValue = (category: T) =>
    Number.isFinite(category.sortOrder)
      ? category.sortOrder as number
      : Number.isFinite(category.menuOrder)
        ? category.menuOrder as number
        : Number.MAX_SAFE_INTEGER;
  const createdTime = (category: T) =>
    category.createdAt instanceof Date
      ? category.createdAt.getTime()
      : Date.parse(String(category.createdAt ?? '')) || 0;
  const ordered = [...categories].sort(
    (left, right) =>
      orderValue(left) - orderValue(right) ||
      createdTime(left) - createdTime(right) ||
      String(left._id).localeCompare(String(right._id))
  );

  if (preferredId !== undefined && targetOrder !== undefined) {
    const currentIndex = ordered.findIndex(
      (category) => String(category._id) === preferredId
    );
    if (currentIndex >= 0) {
      const [preferred] = ordered.splice(currentIndex, 1);
      const targetIndex = Math.max(
        0,
        Math.min(ordered.length, Math.trunc(targetOrder) - 1)
      );
      ordered.splice(targetIndex, 0, preferred);
    }
  }

  return ordered.map((category, index) => ({
    category,
    sortOrder: index + 1,
  }));
}
