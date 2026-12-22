import assert from 'node:assert/strict';
import test from 'node:test';
import { mapCategoryDoc } from './categoryService';

test('legacy category subcategories and display order remain available to the storefront', () => {
  const category = mapCategoryDoc(
    {
      _id: 'category-id',
      name: 'Necklaces',
      slug: 'necklaces',
      description: 'Legacy category description.',
      subcategories: ['Chokers', 'Pendants'],
      displayOrder: 7,
    },
    0
  );

  assert.deepEqual(category.subcategories, ['Chokers', 'Pendants']);
  assert.equal(category.sortOrder, 7);
});
