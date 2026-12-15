import assert from 'node:assert/strict';
import test from 'node:test';
import {
  isCategoryAudienceCompatible,
  matchesStorefrontGenderFilter,
  isStorefrontJewelryProduct,
} from './catalogRules';

test('storefront jewelry eligibility supports Women, Men, Unisex, and legacy Girls categories', () => {
  assert.equal(isStorefrontJewelryProduct('Girls', 'earrings'), true);
  assert.equal(isStorefrontJewelryProduct('Women', 'necklaces'), true);
  assert.equal(isStorefrontJewelryProduct('Men', 'chains'), true);
  assert.equal(isStorefrontJewelryProduct('Men', 'mens-rings'), true);
  assert.equal(isStorefrontJewelryProduct('Unisex', 'earrings'), true);
  assert.equal(isStorefrontJewelryProduct('Unisex', 'mens-bracelets'), true);
  assert.equal(isStorefrontJewelryProduct('Men', 'earrings'), false);
  assert.equal(isStorefrontJewelryProduct('Boys', 'earrings'), false);
  assert.equal(isStorefrontJewelryProduct('Girls', 'mens-jewellery'), false);
});

test('storefront jewelry eligibility accepts explicitly configured categories', () => {
  const configuredCategories = new Set(['bridal-edit']);
  assert.equal(isStorefrontJewelryProduct('Women', 'bridal-edit', configuredCategories), true);
  assert.equal(isStorefrontJewelryProduct('Men', 'bridal-edit', configuredCategories), true);
  assert.equal(isStorefrontJewelryProduct('Girls', 'bridal-edit'), false);
  assert.equal(isStorefrontJewelryProduct('Women', 'bridal-edit'), false);
});

test('category audience must match product gender', () => {
  assert.equal(isCategoryAudienceCompatible('Women', 'Women'), true);
  assert.equal(isCategoryAudienceCompatible('Men', 'Men'), true);
  assert.equal(isCategoryAudienceCompatible('Unisex', 'Women'), true);
  assert.equal(isCategoryAudienceCompatible('Unisex', 'Men'), true);
  assert.equal(isCategoryAudienceCompatible('Men', 'Women'), false);
});

test('storefront gender filters include matching Unisex products', () => {
  assert.equal(matchesStorefrontGenderFilter('Women', 'women'), true);
  assert.equal(matchesStorefrontGenderFilter('Unisex', 'women'), true);
  assert.equal(matchesStorefrontGenderFilter('Men', 'women'), false);
  assert.equal(matchesStorefrontGenderFilter('Men', 'men'), true);
  assert.equal(matchesStorefrontGenderFilter('Unisex', 'men'), true);
  assert.equal(matchesStorefrontGenderFilter('Women', 'men'), false);
});
