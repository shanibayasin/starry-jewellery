export interface HomepageCatalogReadiness {
  hydrated: boolean;
  catalogLoading: boolean;
  catalogError: string | null;
  categoryDataLoaded: boolean;
  activeCategoryCount: number;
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
