import assert from 'node:assert/strict';
import test from 'node:test';
import { getUniqueProductImageSources } from './productImageDisplay';

test('deduplicates Cloudinary images by public ID across transformations', () => {
  assert.deepEqual(
    getUniqueProductImageSources(
      [
        'https://res.cloudinary.com/demo/image/upload/w_400,f_auto/ring.jpg',
        'https://res.cloudinary.com/demo/image/upload/c_fill,w_800/ring.jpg',
        'https://res.cloudinary.com/demo/image/upload/necklace.jpg',
      ],
      'https://res.cloudinary.com/demo/image/upload/w_400,f_auto/ring.jpg'
    ),
    [
      'https://res.cloudinary.com/demo/image/upload/w_400,f_auto/ring.jpg',
      'https://res.cloudinary.com/demo/image/upload/necklace.jpg',
    ]
  );
});

test('excludes a shared fallback only when it is a secondary image', () => {
  const fallback = '/images/shared-gift-box.jpg';
  const actualImage = '/images/earrings.jpg';

  assert.deepEqual(
    getUniqueProductImageSources(
      [actualImage, fallback],
      actualImage,
      [fallback]
    ),
    [actualImage]
  );
  assert.deepEqual(
    getUniqueProductImageSources(
      [fallback, actualImage],
      fallback,
      [fallback]
    ),
    [fallback, actualImage]
  );
});
