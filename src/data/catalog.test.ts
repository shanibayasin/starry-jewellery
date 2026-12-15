import assert from 'node:assert/strict';
import test from 'node:test';
import { PRODUCTS } from './catalog';

test('seedable static products never share an image URL', () => {
  const imageOwners = new Map<string, string>();

  for (const product of PRODUCTS) {
    for (const image of product.images) {
      const owner = imageOwners.get(image);
      assert.equal(owner, undefined, `${product.slug} reuses ${image} from ${owner ?? 'itself'}`);
      imageOwners.set(image, product.slug);
    }
  }
});
