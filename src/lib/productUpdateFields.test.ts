import assert from 'node:assert/strict';
import test from 'node:test';
import { buildProductUpdateFields, createMongoSetUpdate } from './productUpdateFields';

test('includes featured=true and submitted images in the MongoDB $set update', () => {
  const images = ['/images/primary.jpg', '/images/alternate.jpg'];

  assert.deepEqual(
    createMongoSetUpdate(buildProductUpdateFields({ featured: true, images })),
    { $set: { featured: true, images } }
  );
});

test('includes featured=false rather than dropping a false boolean', () => {
  assert.deepEqual(
    createMongoSetUpdate(buildProductUpdateFields({ featured: false })),
    { $set: { featured: false } }
  );
});

test('persists multi-collection, bridal event, and jewellery type assignments', () => {
  const assignments = {
    collectionSlugs: ['bridal-atelier', 'complete-bridal-sets'],
    subcategories: ['Bridal Sets', 'Kundan Sets'],
    jewelleryTypes: ['jewelry-sets', 'necklaces'],
    bridalStyles: ['kundan', 'polki'],
    weddingEvents: ['nikkah-collection', 'walima-collection'],
  };

  assert.deepEqual(
    createMongoSetUpdate(buildProductUpdateFields(assignments)),
    { $set: assignments }
  );
});
