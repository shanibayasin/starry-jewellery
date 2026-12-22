import assert from 'node:assert/strict';
import test from 'node:test';
import { mapCollectionDoc } from './collectionService';

test('legacy title and status fields map to storefront collection properties', () => {
  const collection = mapCollectionDoc({
    _id: 'collection-id',
    title: 'Wedding Collection',
    slug: 'wedding-collection',
    status: 'inactive',
    productIds: [],
  });

  assert.equal(collection.name, 'Wedding Collection');
  assert.equal(collection.isActive, false);
});
