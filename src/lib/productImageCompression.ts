import {
  ADMIN_IMAGE_TYPES,
} from '@/lib/adminImageUpload';
import {
  MAX_COMPRESSED_PRODUCT_IMAGE_BYTES,
} from '@/lib/productImageRules';

const MAX_SOURCE_BYTES = 20 * 1024 * 1024;
const MAX_LONG_SIDE = 2000;
const QUALITY_STEPS = [0.85, 0.78, 0.72, 0.66];

function encodeCanvas(
  canvas: HTMLCanvasElement,
  type: string,
  quality: number
): Promise<Blob> {
  return new Promise((resolve, reject) => {
    canvas.toBlob(
      (blob) => {
        if (blob) resolve(blob);
        else reject(new Error('The browser could not compress this image.'));
      },
      type,
      quality
    );
  });
}

export async function compressProductImage(file: File): Promise<File> {
  if (!ADMIN_IMAGE_TYPES.has(file.type)) {
    throw new Error('Use a JPEG, PNG, WebP, or AVIF image.');
  }
  if (file.size === 0) throw new Error('The selected image is empty.');
  if (file.size > MAX_SOURCE_BYTES) {
    throw new Error('Choose an image that is 20 MB or smaller before compression.');
  }

  let bitmap: ImageBitmap;
  try {
    bitmap = await createImageBitmap(file);
  } catch {
    throw new Error('The selected file could not be decoded as an image.');
  }

  try {
    if (bitmap.width <= 0 || bitmap.height <= 0) {
      throw new Error('The selected file has invalid image dimensions.');
    }

    let width = Math.min(bitmap.width, MAX_LONG_SIDE);
    let height = Math.min(bitmap.height, MAX_LONG_SIDE);
    if (bitmap.width >= bitmap.height) {
      height = Math.max(1, Math.round((bitmap.height * width) / bitmap.width));
    } else {
      width = Math.max(1, Math.round((bitmap.width * height) / bitmap.height));
    }

    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    if (!context) throw new Error('The browser could not prepare this image for upload.');

    for (let cycle = 0; cycle < 6; cycle += 1) {
      canvas.width = width;
      canvas.height = height;
      context.clearRect(0, 0, width, height);
      context.drawImage(bitmap, 0, 0, width, height);

      for (const quality of QUALITY_STEPS) {
        let blob = await encodeCanvas(canvas, 'image/webp', quality);
        if (blob.type !== 'image/webp') {
          context.fillStyle = '#ffffff';
          context.fillRect(0, 0, width, height);
          context.drawImage(bitmap, 0, 0, width, height);
          blob = await encodeCanvas(canvas, 'image/jpeg', quality);
        }

        if (blob.size < MAX_COMPRESSED_PRODUCT_IMAGE_BYTES) {
          const extension = blob.type === 'image/webp' ? 'webp' : 'jpg';
          const filename = file.name.replace(/\.[^.]+$/, '') || 'product-image';
          return new File([blob], `${filename}.${extension}`, {
            type: blob.type,
            lastModified: Date.now(),
          });
        }
      }

      width = Math.max(1, Math.round(width * 0.85));
      height = Math.max(1, Math.round(height * 0.85));
      if (Math.max(width, height) <= 1) break;
    }

    throw new Error(
      'This image is still 2 MB or larger after compression. Choose a smaller or simpler image.'
    );
  } finally {
    bitmap.close();
  }
}
