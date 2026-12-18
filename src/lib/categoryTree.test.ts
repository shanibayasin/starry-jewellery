import assert from 'node:assert/strict';
import test from 'node:test';
import { getCategoryDescendantIds, wouldCreateCategoryCycle } from './categoryTree';

const categories = [
  { id: 'a', parentId: null },
  { id: 'b', parentId: 'a' },
  { id: 'c', parentId: 'b' },
  { id: 'd', parentId: null },
];

test('finds all descendants for parent selection filtering', () => {
  assert.deepEqual([...getCategoryDescendantIds(categories, 'a')].sort(), ['b', 'c']);
});

test('rejects self-parenting and descendant-parent cycles', () => {
  assert.equal(wouldCreateCategoryCycle(categories, 'a', 'a'), true);
  assert.equal(wouldCreateCategoryCycle(categories, 'a', 'c'), true);
  assert.equal(wouldCreateCategoryCycle(categories, 'a', 'd'), false);
  assert.equal(wouldCreateCategoryCycle(categories, 'a', null), false);
});
