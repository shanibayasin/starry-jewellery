import assert from 'node:assert/strict';
import test from 'node:test';
import {
  hasReadyLiveHomepageCatalog,
  selectHomepageCatalogItems,
} from './homepageCatalog';

test('keeps server-rendered products until the live catalog and categories are ready', () => {
  const ready = {
    hydrated: true,
    catalogLoading: false,
    catalogError: null,
    categoryDataLoaded: true,
    activeCategoryCount: 8,
  };

  assert.equal(hasReadyLiveHomepageCatalog(ready), true);
  assert.equal(
    hasReadyLiveHomepageCatalog({ ...ready, catalogLoading: true }),
    false
  );
  assert.equal(
    hasReadyLiveHomepageCatalog({ ...ready, categoryDataLoaded: false }),
    false
  );
  assert.equal(
    hasReadyLiveHomepageCatalog({ ...ready, activeCategoryCount: 0 }),
    false
  );
  assert.equal(
    hasReadyLiveHomepageCatalog({ ...ready, catalogError: 'Catalog unavailable' }),
    false
  );
});

test('uses the last good live catalog when server-rendered fallback is empty', () => {
  assert.deepEqual(
    selectHomepageCatalogItems([], ['live-product'], false),
    ['live-product']
  );
  assert.deepEqual(
    selectHomepageCatalogItems(['server-product'], ['live-product'], false),
    ['server-product']
  );
  assert.deepEqual(
    selectHomepageCatalogItems(['server-product'], ['live-product'], true),
    ['live-product']
  );
});
