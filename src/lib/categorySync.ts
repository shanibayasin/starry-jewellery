export const CATEGORY_SYNC_EVENT = 'starry-categories-updated';

export function dispatchCategorySync(): void {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(CATEGORY_SYNC_EVENT));
  }
}
