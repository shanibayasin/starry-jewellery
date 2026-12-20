import assert from 'node:assert/strict';
import test from 'node:test';
import { hasReadyLiveHomepageCatalog } from './homepageCatalog';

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
