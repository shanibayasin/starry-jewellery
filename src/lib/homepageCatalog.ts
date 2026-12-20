export interface HomepageCatalogReadiness {
  hydrated: boolean;
  catalogLoading: boolean;
  catalogError: string | null;
  categoryDataLoaded: boolean;
  activeCategoryCount: number;
}

export function selectHomepageCatalogItems<T>(
  serverItems: T[],
  liveItems: T[],
  useLiveCatalog: boolean
): T[] {
  if (useLiveCatalog) return liveItems;
  return serverItems.length > 0 ? serverItems : liveItems;
}

export function hasReadyLiveHomepageCatalog({
  hydrated,
  catalogLoading,
  catalogError,
  categoryDataLoaded,
  activeCategoryCount,
}: HomepageCatalogReadiness): boolean {
  return (
    hydrated &&
    !catalogLoading &&
    !catalogError &&
    categoryDataLoaded &&
    activeCategoryCount > 0
  );
}
