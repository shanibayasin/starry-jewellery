import { extractCloudinaryPublicId } from '@/lib/cloudinaryImage';

export function getUniqueProductImageSources(
  sources: readonly string[],
  primaryImage: string,
  excludedSecondaryImages: readonly string[] = []
): string[] {
  const seen = new Set<string>();
  const uniqueImages: string[] = [];

  for (const source of sources) {
    const image = source.trim();
    if (!image) continue;

    const publicId = extractCloudinaryPublicId(image);
    const identity = publicId
      ? `cloudinary:${publicId}`
      : `url:${image.split(/[?#]/, 1)[0]}`;
    if (seen.has(identity)) continue;
    seen.add(identity);

    if (image !== primaryImage && excludedSecondaryImages.includes(image)) continue;
    uniqueImages.push(image);
  }

  return uniqueImages;
}
