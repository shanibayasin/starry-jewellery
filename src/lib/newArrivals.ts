export interface NewArrivalProduct {
  isNewArrival?: boolean;
  newArrivalUntil?: Date | string | null;
}

export function isActiveNewArrival(
  product: NewArrivalProduct,
  now: Date = new Date()
): boolean {
  if (!product.isNewArrival) return false;
  if (product.newArrivalUntil == null) return true;

  const expiry =
    product.newArrivalUntil instanceof Date
      ? product.newArrivalUntil.getTime()
      : Date.parse(product.newArrivalUntil);
  return Number.isFinite(expiry) && expiry > now.getTime();
}

export function sortNewArrivalsByCreatedAt<
  T extends { createdAt?: string; releaseOrder?: number },
>(products: T[]): T[] {
  const timestamp = (product: T) => {
    const createdAt = product.createdAt ? Date.parse(product.createdAt) : Number.NaN;
    return Number.isFinite(createdAt) ? createdAt : product.releaseOrder ?? 0;
  };
  return [...products].sort((a, b) => timestamp(b) - timestamp(a));
}
