import assert from 'node:assert/strict';
import test from 'node:test';
import { mapProductDoc } from './productService';

test('products without a stored homepage visibility flag use the schema default', () => {
  const product = mapProductDoc({
    _id: 'product-id',
    name: 'Legacy product',
    slug: 'legacy-product',
    categorySlug: 'rings',
    images: [],
  });

  assert.equal(product.showOnHomepage, true);
});

test('products explicitly hidden from the homepage remain hidden', () => {
  const product = mapProductDoc({
    _id: 'product-id',
    name: 'Hidden product',
    slug: 'hidden-product',
    categorySlug: 'rings',
    images: [],
    showOnHomepage: false,
  });

  assert.equal(product.showOnHomepage, false);
});
