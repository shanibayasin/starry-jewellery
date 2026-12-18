import {
  MAX_PRODUCT_IMAGE_DIMENSION,
} from '@/lib/productImageRules';

export interface ImageDimensions {
  width: number;
  height: number;
}

function asciiAt(bytes: Uint8Array, offset: number, value: string): boolean {
  return [...value].every((character, index) => bytes[offset + index] === character.charCodeAt(0));
}

export function hasImageSignature(bytes: Uint8Array, mimeType: string): boolean {
  if (mimeType === 'image/jpeg') {
    return bytes.length >= 3 && bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff;
  }
  if (mimeType === 'image/png') {
    return (
      bytes.length >= 8 &&
      bytes[0] === 0x89 &&
      asciiAt(bytes, 1, 'PNG') &&
      bytes[4] === 0x0d &&
      bytes[5] === 0x0a &&
      bytes[6] === 0x1a &&
      bytes[7] === 0x0a
    );
  }
  if (mimeType === 'image/webp') {
    return bytes.length >= 12 && asciiAt(bytes, 0, 'RIFF') && asciiAt(bytes, 8, 'WEBP');
  }
  if (mimeType === 'image/avif') {
    if (bytes.length < 16 || !asciiAt(bytes, 4, 'ftyp')) return false;
    const brandEnd = Math.min(bytes.length - 3, 64);
    for (let offset = 8; offset < brandEnd; offset += 4) {
      if (asciiAt(bytes, offset, 'avif') || asciiAt(bytes, offset, 'avis')) return true;
    }
  }
  return false;
}

function jpegDimensions(bytes: Uint8Array): ImageDimensions | null {
  const startOfFrameMarkers = new Set([
    0xc0, 0xc1, 0xc2, 0xc3, 0xc5, 0xc6, 0xc7, 0xc9, 0xca, 0xcb, 0xcd, 0xce, 0xcf,
  ]);
  let offset = 2;

  while (offset < bytes.length) {
    while (bytes[offset] === 0xff) offset += 1;
    const marker = bytes[offset];
    offset += 1;
    if (marker === undefined || marker === 0xd9 || marker === 0xda) return null;
    if (marker === 0x01 || (marker >= 0xd0 && marker <= 0xd7)) continue;
    if (offset + 2 > bytes.length) return null;

    const segmentLength = (bytes[offset] << 8) | bytes[offset + 1];
    if (segmentLength < 2 || offset + segmentLength > bytes.length) return null;
    if (startOfFrameMarkers.has(marker)) {
      if (segmentLength < 7) return null;
      return {
        height: (bytes[offset + 3] << 8) | bytes[offset + 4],
        width: (bytes[offset + 5] << 8) | bytes[offset + 6],
      };
    }
    offset += segmentLength;
  }
  return null;
}

function webpDimensions(bytes: Uint8Array): ImageDimensions | null {
  const chunk = String.fromCharCode(...bytes.slice(12, 16));
  if (chunk === 'VP8X' && bytes.length >= 30) {
    return {
      width: 1 + bytes[24] + (bytes[25] << 8) + (bytes[26] << 16),
      height: 1 + bytes[27] + (bytes[28] << 8) + (bytes[29] << 16),
    };
  }
  if (chunk === 'VP8L' && bytes.length >= 25 && bytes[20] === 0x2f) {
    return {
      width: 1 + bytes[21] + ((bytes[22] & 0x3f) << 8),
      height: 1 + (bytes[22] >> 6) + (bytes[23] << 2) + ((bytes[24] & 0x0f) << 10),
    };
  }
  if (
    chunk === 'VP8 ' &&
    bytes.length >= 30 &&
    bytes[23] === 0x9d &&
    bytes[24] === 0x01 &&
    bytes[25] === 0x2a
  ) {
    return {
      width: ((bytes[26] | (bytes[27] << 8)) & 0x3fff),
      height: ((bytes[28] | (bytes[29] << 8)) & 0x3fff),
    };
  }
  return null;
}

function avifDimensions(bytes: Uint8Array): ImageDimensions | null {
  for (let offset = 4; offset + 16 <= bytes.length; offset += 1) {
    if (!asciiAt(bytes, offset, 'ispe')) continue;
    const boxSize =
      (bytes[offset - 4] * 0x1000000) +
      (bytes[offset - 3] << 16) +
      (bytes[offset - 2] << 8) +
      bytes[offset - 1];
    if (boxSize < 20 || offset - 4 + boxSize > bytes.length) continue;
    return {
      width:
        (bytes[offset + 8] * 0x1000000) +
        (bytes[offset + 9] << 16) +
        (bytes[offset + 10] << 8) +
        bytes[offset + 11],
      height:
        (bytes[offset + 12] * 0x1000000) +
        (bytes[offset + 13] << 16) +
        (bytes[offset + 14] << 8) +
        bytes[offset + 15],
    };
  }
  return null;
}

export function readImageDimensions(
  bytes: Uint8Array,
  mimeType: string
): ImageDimensions | null {
  if (!hasImageSignature(bytes, mimeType)) return null;

  if (mimeType === 'image/png' && bytes.length >= 24) {
    return {
      width:
        (bytes[16] * 0x1000000) +
        (bytes[17] << 16) +
        (bytes[18] << 8) +
        bytes[19],
      height:
        (bytes[20] * 0x1000000) +
        (bytes[21] << 16) +
        (bytes[22] << 8) +
        bytes[23],
    };
  }
  if (mimeType === 'image/jpeg') return jpegDimensions(bytes);
  if (mimeType === 'image/webp') return webpDimensions(bytes);
  if (mimeType === 'image/avif') return avifDimensions(bytes);
  return null;
}

export function exceedsProductImageDimensionLimit(dimensions: ImageDimensions): boolean {
  return (
    dimensions.width <= 0 ||
    dimensions.height <= 0 ||
    dimensions.width > MAX_PRODUCT_IMAGE_DIMENSION ||
    dimensions.height > MAX_PRODUCT_IMAGE_DIMENSION
  );
}
