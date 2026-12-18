import assert from 'node:assert/strict';
import test from 'node:test';
import { isActiveNewArrival, sortNewArrivalsByCreatedAt } from './newArrivals';

const now = new Date('2026-12-18T12:00:00.000Z');

test('active New Arrivals can have no expiry or an expiry in the future', () => {
  assert.equal(isActiveNewArrival({ isNewArrival: true, newArrivalUntil: null }, now), true);
  assert.equal(
    isActiveNewArrival(
      { isNewArrival: true, newArrivalUntil: '2026-12-19T12:00:00.000Z' },
      now
    ),
    true
  );
});

test('expired or unflagged products are not active New Arrivals', () => {
  assert.equal(
    isActiveNewArrival(
      { isNewArrival: true, newArrivalUntil: '2026-12-18T11:59:59.999Z' },
      now
    ),
    false
  );
  assert.equal(
    isActiveNewArrival(
      { isNewArrival: true, newArrivalUntil: '2026-12-18T12:00:00.000Z' },
      now
    ),
    false
  );
  assert.equal(isActiveNewArrival({ isNewArrival: false, newArrivalUntil: null }, now), false);
});

test('New Arrivals sort by createdAt descending', () => {
  const products = [
    { id: 'old', createdAt: '2026-12-01T00:00:00.000Z' },
    { id: 'newest', createdAt: '2026-12-17T00:00:00.000Z' },
    { id: 'middle', createdAt: '2026-12-10T00:00:00.000Z' },
  ];

  assert.deepEqual(
    sortNewArrivalsByCreatedAt(products).map((product) => product.id),
    ['newest', 'middle', 'old']
  );
});
