import assert from 'node:assert/strict';
import test from 'node:test';
import { buildProductUpdateFields } from './productUpdateFields';
import {
  ProductImageUpdateValidationError,
  validateProductImageUpdates,
} from './productImageUpdateValidation';

const previousCloudName = process.env.CLOUDINARY_CLOUD_NAME;
const previousAllowedCloudNames = process.env.CLOUDINARY_ALLOWED_CLOUD_NAMES;
process.env.CLOUDINARY_CLOUD_NAME = 'if0knhgd';
process.env.CLOUDINARY_ALLOWED_CLOUD_NAMES = 'dfphnfub1';

test.after(() => {
  if (previousCloudName === undefined) delete process.env.CLOUDINARY_CLOUD_NAME;
  else process.env.CLOUDINARY_CLOUD_NAME = previousCloudName;
  if (previousAllowedCloudNames === undefined) {
    delete process.env.CLOUDINARY_ALLOWED_CLOUD_NAMES;
  } else {
    process.env.CLOUDINARY_ALLOWED_CLOUD_NAMES = previousAllowedCloudNames;
  }
});

test('allows an unchanged saved image from the previous owned cloud while updating featured', () => {
  const savedImage =
    'https://res.cloudinary.com/dfphnfub1/image/upload/v123/starry-jewellery/products/old.webp';

  assert.doesNotThrow(() => validateProductImageUpdates([savedImage], [savedImage]));
  assert.deepEqual(buildProductUpdateFields({ featured: true, images: [savedImage] }), {
    featured: true,
    images: [savedImage],
  });
});

test('rejects a newly submitted image from an unapproved host', () => {
  assert.throws(
    () =>
      validateProductImageUpdates(
        ['https://images.example.com/new.webp'],
        ['/images/previous.jpg']
      ),
    (error: unknown) =>
      error instanceof ProductImageUpdateValidationError &&
      error.fieldErrors['images.0']?.[0].includes('this store’s Cloudinary account')
  );
});

test('allows a price-only update without revalidating unchanged saved images', () => {
  const oldSavedImage =
    'https://res.cloudinary.com/dfphnfub1/image/upload/legacy.webp';
  const update = buildProductUpdateFields({ price: 2500 });

  assert.doesNotThrow(() => validateProductImageUpdates(undefined, [oldSavedImage]));
  assert.deepEqual(update, { price: 2500 });
});

test('allows empty images only when the caller permits image-pending products', () => {
  assert.doesNotThrow(() => validateProductImageUpdates([], [], true));
  assert.throws(
    () => validateProductImageUpdates([], []),
    (error: unknown) =>
      error instanceof ProductImageUpdateValidationError &&
      error.fieldErrors.images?.[0].includes('At least one product image URL is required')
  );
});
