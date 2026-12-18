const CLOUDINARY_IMAGE_HOST = 'res.cloudinary.com';

export const DELETED_IMAGE_FALLBACK = '/images/hero_bridal_gold_set_1796227151793.jpg';

const TRANSFORMATION_KEYS = new Set([
  'a', 'ar', 'b', 'bo', 'c', 'cs', 'd', 'dn', 'du', 'e', 'f', 'fl', 'g',
  'h', 'if', 'ki', 'l', 'o', 'p', 'pg', 'q', 'r', 's', 't', 'u', 'w', 'x', 'y', 'z',
]);

function isTransformationSegment(value: string | undefined): value is string {
  if (!value) return false;
  return value.split(',').every((part) => {
    const separator = part.indexOf('_');
    return separator > 0 && TRANSFORMATION_KEYS.has(part.slice(0, separator));
  });
}

export function getCloudinaryImageUrl(value: string, transformation = 'w_400,f_auto,q_auto'): string {
  try {
    const url = new URL(value);
    if (url.hostname !== CLOUDINARY_IMAGE_HOST) return value;
    const parts = url.pathname.split('/');
    const uploadIndex = parts.indexOf('upload');
    if (uploadIndex < 0) return value;
    const transformIndex = uploadIndex + 1;
    if (parts[transformIndex] === transformation) return value;
    if (isTransformationSegment(parts[transformIndex])) {
      parts[transformIndex] = transformation;
    } else {
      parts.splice(transformIndex, 0, transformation);
    }
    url.pathname = parts.join('/');
    return url.toString();
  } catch {
    return value;
  }
}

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
