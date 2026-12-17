import assert from 'node:assert/strict';
import test from 'node:test';
import { normalizeCategoryOrder } from '@/lib/categoryOrder';

test('normalizes duplicate and missing category order values', () => {
  const ordered = normalizeCategoryOrder([
    { _id: 'third', sortOrder: 4, createdAt: '2026-01-03' },
    { _id: 'first', sortOrder: 1, createdAt: '2026-01-01' },
    { _id: 'second', sortOrder: 4, createdAt: '2026-01-02' },
    { _id: 'legacy', sortOrder: null, menuOrder: 8, createdAt: '2026-01-04' },
  ]);

  assert.deepEqual(
    ordered.map(({ category, sortOrder }) => [category._id, sortOrder]),
    [
      ['first', 1],
      ['second', 2],
      ['third', 3],
      ['legacy', 4],
    ]
  );
});

test('moves a category to a requested position and renumbers every category', () => {
  const ordered = normalizeCategoryOrder(
    [
      { _id: 'a', sortOrder: 1 },
      { _id: 'b', sortOrder: 2 },
      { _id: 'c', sortOrder: 3 },
    ],
    'a',
    3
  );

  assert.deepEqual(
    ordered.map(({ category, sortOrder }) => [category._id, sortOrder]),
    [
      ['b', 1],
      ['c', 2],
      ['a', 3],
    ]
  );
});
