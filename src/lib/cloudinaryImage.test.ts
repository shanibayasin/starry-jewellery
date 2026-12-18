import assert from 'node:assert/strict';
import test from 'node:test';
import {
  extractCloudinaryPublicId,
  getCloudinaryImageUrl,
  referencesCloudinaryImage,
} from './cloudinaryImage';

test('extracts public IDs from original and transformed Cloudinary URLs', () => {
  assert.equal(
    extractCloudinaryPublicId(
      'https://res.cloudinary.com/demo/image/upload/v1740000000/starry-jewellery/ring.webp'
    ),
    'starry-jewellery/ring'
  );
  assert.equal(
    extractCloudinaryPublicId(
      'https://res.cloudinary.com/demo/image/upload/c_fill,w_800/v1740000000/starry-jewellery/ring.jpg'
    ),
    'starry-jewellery/ring'
  );
});

test('adds the category delivery transformation once', () => {
  const url = 'https://res.cloudinary.com/demo/image/upload/starry-jewellery/ring.jpg';
  assert.equal(
    getCloudinaryImageUrl(url),
    'https://res.cloudinary.com/demo/image/upload/w_400,f_auto,q_auto/starry-jewellery/ring.jpg'
  );
  assert.equal(
    getCloudinaryImageUrl(getCloudinaryImageUrl(url)),
    getCloudinaryImageUrl(url)
  );
});

test('uses the requested responsive transformation in place of an existing one', () => {
  const url = 'https://res.cloudinary.com/demo/image/upload/w_400,f_auto,q_auto/ring.jpg';
  assert.equal(
    getCloudinaryImageUrl(url, 'w_600,f_auto,q_auto'),
    'https://res.cloudinary.com/demo/image/upload/w_600,f_auto,q_auto/ring.jpg'
  );
});

test('does not infer Cloudinary IDs from local or unrelated image URLs', () => {
  assert.equal(extractCloudinaryPublicId('/images/ring.jpg'), '');
  assert.equal(extractCloudinaryPublicId('https://example.com/ring.jpg'), '');
  assert.equal(
    referencesCloudinaryImage('/images/ring.jpg', 'starry-jewellery/ring'),
    false
  );
});
