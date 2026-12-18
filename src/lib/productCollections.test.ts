import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeCollectionAssignments, productBelongsToCollection } from './productCollections';

test('keeps the primary collection and unique additional assignments', () => {
  assert.deepEqual(
    normalizeCollectionAssignments(' Bridal-Atelier ', [
      'nikah-collection',
      'bridal-atelier',
      '  walima-collection ',
    ]),
    ['bridal-atelier', 'nikah-collection', 'walima-collection']
  );
});

test('matches legacy primary and additional collection assignments', () => {
    const product = {
      collection: 'bridal-atelier',
      collectionSlugs: ['nikkah-collection', 'walima-collection'],
    };

    assert.equal(productBelongsToCollection(product, 'bridal-atelier'), true);
    assert.equal(productBelongsToCollection(product, 'nikkah-collection'), true);
    assert.equal(productBelongsToCollection(product, 'mehndi-collection'), false);
});
