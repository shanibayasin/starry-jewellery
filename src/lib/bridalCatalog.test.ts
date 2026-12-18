import assert from 'node:assert/strict';
import test from 'node:test';
import {
  BRIDAL_ROOT_COLLECTION_SLUG,
  hasBridalJewelleryType,
  hasBridalJewelleryStyle,
  hasBridalProductAssignment,
  hasBridalWeddingOccasion,
  isBridalCategoryRecord,
} from './bridalCatalog';

test('identifies Bridal products through the canonical collection assignment', () => {
  assert.equal(hasBridalProductAssignment({ collectionSlug: BRIDAL_ROOT_COLLECTION_SLUG }), true);
  assert.equal(hasBridalProductAssignment({ collectionSlugs: [BRIDAL_ROOT_COLLECTION_SLUG] }), true);
  assert.equal(hasBridalProductAssignment({ collectionSlug: 'everyday-fine-gold' }), false);
});

test('keeps Bridal categories distinct and recognizes legacy Bridal slugs', () => {
  assert.equal(isBridalCategoryRecord({ isBridalCategory: true, slug: 'earrings' }), true);
  assert.equal(isBridalCategoryRecord({ slug: 'bridal-earrings' }), true);
  assert.equal(isBridalCategoryRecord({ slug: 'complete-bridal-sets' }), true);
  assert.equal(isBridalCategoryRecord({ slug: 'earrings', isBridalCategory: false }), false);
});

test('matches both admin Bridal jewellery types and legacy product assignments', () => {
  assert.equal(
    hasBridalJewelleryType({ jewelleryTypes: ['bridal-earrings'] }, 'bridal-earrings'),
    true
  );
  assert.equal(
    hasBridalJewelleryType({ category: 'bridal-jewelry-sets' }, 'bridal-necklace-sets'),
    true
  );
  assert.equal(
    hasBridalJewelleryType({ jewelleryTypes: ['bridal-earrings'] }, 'bridal-rings'),
    false
  );
});

test('filters Bridal products by their assigned wedding occasion', () => {
  const product = { weddingEvents: ['walima-collection'] };
  assert.equal(hasBridalWeddingOccasion(product, 'walima-collection'), true);
  assert.equal(hasBridalWeddingOccasion(product, 'nikkah-collection'), false);
});

test('matches an occasion through product collection assignments and collection product IDs', () => {
  assert.equal(
    hasBridalWeddingOccasion({ collection: 'mehndi-collection' }, 'mehndi-collection'),
    true
  );
  assert.equal(
    hasBridalWeddingOccasion(
      { collectionSlugs: ['nikkah-collection'] },
      'nikkah-collection'
    ),
    true
  );
  assert.equal(
    hasBridalWeddingOccasion({ id: 'bridal-product-1' }, 'barat-collection', [
      'bridal-product-1',
    ]),
    true
  );
  assert.equal(
    hasBridalWeddingOccasion({ id: 'bridal-product-2' }, 'barat-collection', [
      'bridal-product-1',
    ]),
    false
  );
});

test('filters Bridal products by their assigned jewellery style', () => {
  const product = { bridalStyles: ['polki', 'kundan'] };
  assert.equal(hasBridalJewelleryStyle(product, 'polki'), true);
  assert.equal(hasBridalJewelleryStyle(product, 'pearl'), false);
});
