const CLOUDINARY_IMAGE_HOST = 'res.cloudinary.com';

export const DELETED_IMAGE_FALLBACK = '/images/hero_bridal_gold_set_1796227151793.jpg';

export function extractCloudinaryPublicId(value: string): string {
  try {
    const url = new URL(value);
    if (url.hostname !== CLOUDINARY_IMAGE_HOST) return '';

    const path = url.pathname.split('/');
    const uploadIndex = path.indexOf('upload');
    if (uploadIndex < 0) return '';

    const segments = path.slice(uploadIndex + 1);
    while (
      segments.length > 0 &&
      (/^v\d+$/.test(segments[0]) || /^[a-z]_[^/]+(?:,[^/]+)*$/.test(segments[0]))
    ) {
      segments.shift();
    }

    const publicId = segments.join('/');
    const extensionIndex = publicId.lastIndexOf('.');
    return (extensionIndex > publicId.lastIndexOf('/') ? publicId.slice(0, extensionIndex) : publicId)
      .trim();
  } catch {
    return '';
  }
}

export function referencesCloudinaryImage(value: string, publicId: string): boolean {
  return value === publicId || extractCloudinaryPublicId(value) === publicId;
}
