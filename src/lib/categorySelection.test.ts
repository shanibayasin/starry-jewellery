import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isCategoryFeatured,
  migrateFeaturedCategoryIds,
  removeFeaturedCategory,
  toggleFeaturedCategory,
} from '@/lib/categorySelection';

test('legacy admin category selections migrate to stable slugs', () => {
  assert.deepEqual(migrateFeaturedCategoryIds(['cat-1', 'earrings', 'mongo-id']), [
    'earrings',
    'mongo-id',
  ]);
});

test('category selection recognizes legacy IDs, slugs, and current Mongo IDs', () => {
  const category = { id: 'mongo-earrings', slug: 'earrings' };

  assert.equal(isCategoryFeatured(category, ['cat-1']), true);
  assert.equal(isCategoryFeatured(category, ['earrings']), true);
  assert.equal(isCategoryFeatured(category, ['mongo-earrings']), true);
});

test('toggling and deleting a category remove all equivalent selection keys', () => {
  const category = { id: 'mongo-earrings', slug: 'earrings' };

  assert.deepEqual(toggleFeaturedCategory(category, ['cat-1', 'necklaces']), ['necklaces']);
  assert.deepEqual(toggleFeaturedCategory(category, ['necklaces']), [
    'necklaces',
    'mongo-earrings',
  ]);
  assert.deepEqual(removeFeaturedCategory(category, ['cat-1', 'necklaces']), ['necklaces']);
});
