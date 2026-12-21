export function getCollectionRouteSlug(slug: string): string {
  const normalized = slug.trim().toLowerCase();
  return normalized.endsWith('-collection')
    ? normalized.slice(0, -'-collection'.length)
    : normalized;
}

export function getCollectionHref(slug: string): string {
  if (slug.trim().toLowerCase() === 'luxury-collection') {
    return '/collections/signature';
  }
  return `/collections/${encodeURIComponent(getCollectionRouteSlug(slug))}`;
}

export function getWeddingImageFolderSlug(slug: string): string {
  return getCollectionRouteSlug(slug);
}
