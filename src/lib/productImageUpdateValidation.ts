import { formatProductValidationIssues } from '@/lib/productValidationErrors';
import { isProductImageUrl } from '@/lib/validators';
import { MAX_PRODUCT_IMAGE_COUNT } from '@/lib/productImageRules';

export class ProductImageUpdateValidationError extends Error {
  fieldErrors: Record<string, string[]>;

  constructor(fieldErrors: Record<string, string[]>) {
    const formatted = Object.entries(fieldErrors)
      .map(([field, messages]) => `${field}: ${messages.join(', ')}`)
      .join('; ');
    super(formatted || 'Product image URL is invalid.');
    this.name = 'ProductImageUpdateValidationError';
    this.fieldErrors = fieldErrors;
  }
}

export function validateProductImageUpdates(
  submittedImages: readonly unknown[] | undefined,
  savedImages: readonly string[],
  allowEmpty = false
): void {
  if (!submittedImages) return;

  const savedImageSet = new Set(savedImages.map((image) => image.trim()));
  const issues: Array<{ path: (string | number)[]; message: string }> = [];
  if (submittedImages.length === 0 && !allowEmpty) {
    issues.push({ path: ['images'], message: 'At least one product image URL is required.' });
  }
  if (submittedImages.length > MAX_PRODUCT_IMAGE_COUNT) {
    issues.push({
      path: ['images'],
      message: `A product can have up to ${MAX_PRODUCT_IMAGE_COUNT} images.`,
    });
  }

  submittedImages.forEach((value, index) => {
    if (typeof value !== 'string' || value.trim().length === 0) {
      issues.push({ path: ['images', index], message: 'Product image URL is required.' });
      return;
    }

    if (savedImageSet.has(value.trim()) || isProductImageUrl(value)) return;
    issues.push({
      path: ['images', index],
      message:
        'Product images must use this store’s Cloudinary account or a /images/ path.',
    });
  });

  if (issues.length === 0) return;

  const { fieldErrors } = formatProductValidationIssues(
    issues,
    'Invalid product image URL.'
  );
  throw new ProductImageUpdateValidationError(fieldErrors);
}
