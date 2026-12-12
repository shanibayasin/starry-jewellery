export function normalizeStarryBrand(value: string): string {
  return value.replace(/zarza|starry/gi, 'starry');
}
