import assert from 'node:assert/strict';
import test from 'node:test';
import { categoryInputSchema, productInputSchema, slugify } from './validators';

const categoryWithoutImage = {
  name: 'Test Category',
  slug: 'test-category',
  description: 'A test category description for validation.',
  audience: 'Women',
  image: '',
};

const previousCloudName = process.env.CLOUDINARY_CLOUD_NAME;
process.env.CLOUDINARY_CLOUD_NAME = 'demo';

test.after(() => {
  if (previousCloudName === undefined) delete process.env.CLOUDINARY_CLOUD_NAME;
  else process.env.CLOUDINARY_CLOUD_NAME = previousCloudName;
});

test('active categories require an image', () => {
  assert.equal(categoryInputSchema.safeParse(categoryWithoutImage).success, false);
  assert.equal(
    categoryInputSchema.safeParse({ ...categoryWithoutImage, isActive: false }).success,
    true
  );
});

test('active categories accept only their configured Cloudinary image URL', () => {
  assert.equal(
    categoryInputSchema.safeParse({
      ...categoryWithoutImage,
      image: 'https://res.cloudinary.com/demo/image/upload/starry-jewellery/category.jpg',
    }).success,
    true
  );
  assert.equal(
    categoryInputSchema.safeParse({
      ...categoryWithoutImage,
      image: 'https://res.cloudinary.com/another/image/upload/category.jpg',
    }).success,
    false
  );
  assert.equal(
    categoryInputSchema.safeParse({
      ...categoryWithoutImage,
      image: '/images/category.jpg',
    }).success,
    false
  );
});

test('category descriptions enforce the 20-to-500 character limit', () => {
  assert.equal(
    categoryInputSchema.safeParse({
      ...categoryWithoutImage,
      description: 'Too short',
      isActive: false,
    }).success,
    false
  );
  assert.equal(
    categoryInputSchema.safeParse({
      ...categoryWithoutImage,
      description: 'x'.repeat(501),
      isActive: false,
    }).success,
    false
  );
});

test('slugify removes leading and trailing hyphens', () => {
  assert.equal(slugify('--Starry--Jewellery--'), 'starry-jewellery');
  assert.equal(slugify('---'), '');
});

test('product API schema defaults New Arrival to false', () => {
  const result = productInputSchema.safeParse({
    name: 'Test jewellery product',
    description: 'An elegant product description for testing.',
    category: 'earrings',
    gender: 'Women',
    price: 2500,
    images: ['/images/test-product.jpg'],
    sku: 'TEST-001',
    stock: 5,
    material: 'Gold',
    weight: '2 g',
  });

  assert.equal(result.success, true);
  if (result.success) assert.equal(result.data.isNewArrival, false);
});
