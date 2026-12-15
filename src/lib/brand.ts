export function normalizeStarryBrand(value: string): string {
  return value.replace(/zarza|starry/gi, 'starry');
}

export function normalizeJewellerySpelling(value: string): string {
  return value.replace(/\bjewelry\b/gi, (word) =>
    word === word.toUpperCase()
      ? 'JEWELLERY'
      : word[0] === word[0].toUpperCase()
        ? 'Jewellery'
        : 'jewellery'
  );
}
