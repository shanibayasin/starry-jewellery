import assert from 'node:assert/strict';
import test from 'node:test';
import {
  categoryInputSchema,
  bridalProductInputSchema,
  bridalProductUpdateSchema,
  isProductImageCandidateUrl,
  isProductImageUrl,
  productInputSchema,
  productUpdateSchema,
  slugify,
} from './validators';

const categoryWithoutImage = {
  name: 'Test Category',
  slug: 'test-category',
  description: 'A test category description for validation.',
  audience: 'Women',
  image: '',
};

const previousCloudName = process.env.CLOUDINARY_CLOUD_NAME;
const previousAllowedCloudNames = process.env.CLOUDINARY_ALLOWED_CLOUD_NAMES;
process.env.CLOUDINARY_CLOUD_NAME = 'demo';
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

test('active categories require an image', () => {
  assert.equal(categoryInputSchema.safeParse(categoryWithoutImage).success, false);
  assert.equal(
    categoryInputSchema.safeParse({ ...categoryWithoutImage, isActive: false }).success,
    true
  );
});

test('active jewellery styles can be managed without a category cover image', () => {
  assert.equal(
    categoryInputSchema.safeParse({
      ...categoryWithoutImage,
      isBridalCategory: true,
      isJewelleryStyle: true,
    }).success,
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

test('product images accept local paths and only configured Cloudinary accounts', () => {
  assert.equal(isProductImageUrl('/images/product.jpg'), true);
  assert.equal(
    isProductImageUrl(
      'https://res.cloudinary.com/demo/image/upload/w_600,f_auto,q_auto/product.jpg'
    ),
    true
  );
  assert.equal(
    isProductImageUrl('https://res.cloudinary.com/dfphnfub1/image/upload/product.jpg'),
    true
  );
  assert.equal(
    isProductImageUrl('https://res.cloudinary.com/another/image/upload/product.jpg'),
    false
  );
  assert.equal(isProductImageUrl('https://images.example.com/product.jpg'), false);
});

test('product image URL input allows only local paths or Cloudinary delivery URLs', () => {
  assert.equal(isProductImageCandidateUrl('/images/product.jpg'), true);
  assert.equal(
    isProductImageCandidateUrl('https://res.cloudinary.com/demo/image/upload/product.jpg'),
    true
  );
  assert.equal(isProductImageCandidateUrl('https://images.example.com/product.jpg'), false);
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

test('allows Bridal products to be created and edited before image upload', () => {
  const product = {
    name: 'Bridal test necklace set',
    description: 'A Bridal test necklace set awaiting its Cloudinary image.',
    category: 'bridal-jewellery-sets',
    gender: 'Women',
    price: 25000,
    images: [],
    sku: 'BRD-TEST-001',
    stock: 5,
    material: 'Bridal jewellery',
    weight: 'Standard',
  };

  assert.equal(bridalProductInputSchema.safeParse(product).success, true);
  assert.equal(productInputSchema.safeParse(product).success, false);
  assert.equal(bridalProductUpdateSchema.safeParse({ images: [] }).success, true);
  assert.equal(productUpdateSchema.safeParse({ images: [] }).success, false);
});
