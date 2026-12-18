export interface CategoryTreeNode {
  id: string;
  parentId?: string | null;
}

export function getCategoryDescendantIds(
  categories: readonly CategoryTreeNode[],
  rootId: string
): Set<string> {
  const descendants = new Set<string>();
  const parentIds = new Set([rootId]);
  let changed = true;

  while (changed) {
    changed = false;
    for (const category of categories) {
      if (
        category.parentId &&
        parentIds.has(category.parentId) &&
        !descendants.has(category.id)
      ) {
        descendants.add(category.id);
        parentIds.add(category.id);
        changed = true;
      }
    }
  }

  return descendants;
}

export function wouldCreateCategoryCycle(
  categories: readonly CategoryTreeNode[],
  categoryId: string,
  proposedParentId: string | null
): boolean {
  if (!proposedParentId) return false;
  if (proposedParentId === categoryId) return true;

  const byId = new Map(categories.map((category) => [category.id, category]));
  const visited = new Set<string>();
  let currentId: string | null = proposedParentId;

  while (currentId) {
    if (currentId === categoryId || visited.has(currentId)) return true;
    visited.add(currentId);
    currentId = byId.get(currentId)?.parentId ?? null;
  }

  return false;
}
