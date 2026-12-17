export const MAX_ADMIN_IMAGE_BYTES = 20 * 1024 * 1024;
export const ADMIN_IMAGE_TYPES = new Set([
  'image/jpeg',
  'image/png',
  'image/webp',
  'image/avif',
]);

export interface AdminImageUploadResult {
  url: string;
  publicId: string;
}

export function uploadAdminImage(
  file: File,
  options: { folder?: string; onProgress?: (progress: number) => void } = {}
): Promise<AdminImageUploadResult> {
  if (!ADMIN_IMAGE_TYPES.has(file.type)) {
    return Promise.reject(new Error('Use a JPEG, PNG, WebP, or AVIF image.'));
  }
  if (file.size === 0) {
    return Promise.reject(new Error('The selected image is empty.'));
  }
  if (file.size > MAX_ADMIN_IMAGE_BYTES) {
    return Promise.reject(new Error('Image size must be 20 MB or smaller.'));
  }

  const body = new FormData();
  body.append('file', file);
  if (options.folder) body.append('folder', options.folder);

  return new Promise((resolve, reject) => {
    const request = new XMLHttpRequest();
    request.open('POST', '/api/upload');
    request.withCredentials = true;
    request.upload.addEventListener('progress', (event) => {
      if (event.lengthComputable) {
        options.onProgress?.(Math.round((event.loaded / event.total) * 100));
      }
    });
    request.addEventListener('load', () => {
      let result: Partial<AdminImageUploadResult> & { error?: string };
      try {
        result = JSON.parse(request.responseText) as typeof result;
      } catch {
        reject(new Error('The image upload returned an invalid response.'));
        return;
      }
      if (request.status < 200 || request.status >= 300) {
        reject(new Error(result.error || 'Could not upload this image.'));
        return;
      }
      if (!result.url || !result.publicId) {
        reject(new Error('The image upload did not return a URL and public ID.'));
        return;
      }
      resolve({ url: result.url, publicId: result.publicId });
    });
    request.addEventListener('error', () => reject(new Error('Image upload network error.')));
    request.addEventListener('abort', () => reject(new Error('Image upload was cancelled.')));
    request.send(body);
  });
}
