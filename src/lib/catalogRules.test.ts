import assert from 'node:assert/strict';
import test from 'node:test';
import { isStorefrontJewelryProduct } from './catalogRules';

test('storefront jewelry eligibility includes Girls in approved jewelry categories only', () => {
  assert.equal(isStorefrontJewelryProduct('Girls', 'earrings'), true);
  assert.equal(isStorefrontJewelryProduct('Women', 'necklaces'), true);
  assert.equal(isStorefrontJewelryProduct('Boys', 'earrings'), false);
  assert.equal(isStorefrontJewelryProduct('Girls', 'mens-jewellery'), false);
});

test('storefront jewelry eligibility accepts explicitly configured categories', () => {
  const configuredCategories = new Set(['bridal-edit']);
  assert.equal(isStorefrontJewelryProduct('Women', 'bridal-edit', configuredCategories), true);
  assert.equal(isStorefrontJewelryProduct('Girls', 'bridal-edit'), false);
  assert.equal(isStorefrontJewelryProduct('Women', 'bridal-edit'), false);
});
