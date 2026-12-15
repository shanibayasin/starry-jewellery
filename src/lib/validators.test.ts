import assert from 'node:assert/strict';
import test from 'node:test';
import { categoryInputSchema } from './validators';

const categoryWithoutImage = {
  name: 'Test Category',
  slug: 'test-category',
  tagline: 'A test category',
  audience: 'Women',
  image: '',
};

test('active categories require an image', () => {
  assert.equal(categoryInputSchema.safeParse(categoryWithoutImage).success, false);
  assert.equal(
    categoryInputSchema.safeParse({ ...categoryWithoutImage, isActive: false }).success,
    true
  );
});

test('active categories accept a valid image URL', () => {
  assert.equal(
    categoryInputSchema.safeParse({
      ...categoryWithoutImage,
      image: '/images/category.jpg',
    }).success,
    true
  );
});
