'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CMS_STORAGE_KEY,
  CMS_SYNC_EVENT,
  adminCollectionToCollectionInfo,
  getDefaultCmsSnapshot,
  loadCmsSnapshot,
} from '@/lib/storefrontSync';
import {
  isStorefrontJewelryProduct,
} from '@/lib/catalogRules';
import { CATEGORY_SYNC_EVENT } from '@/lib/categorySync';
import type {
  AdminCollection,
  AdminContentPage,
  AdminHomepageConfig,
  AdminSettings,
  HomepageCategorySettings,
  StorefrontCmsSnapshot,
} from '@/types/admin';
import type { CategoryInfo, CollectionInfo, Product } from '@/types/store';

interface StorefrontCmsContextValue {
  snapshot: StorefrontCmsSnapshot;
  hydrated: boolean;
  catalogLoading: boolean;
  catalogError: string | null;
  categoryDataLoaded: boolean;
  publishedProducts: Product[];
  newArrivalProducts: Product[];
  activeStoreCategories: CategoryInfo[];
  mongoStoreCategories: CategoryInfo[];
  activeCollections: AdminCollection[];
  activeStoreCollections: CollectionInfo[];
  homepageConfig: AdminHomepageConfig;
  contentPages: AdminContentPage[];
  settings: AdminSettings;
}

interface CategoryListResponse {
  categories: CategoryInfo[];
  source: 'mongodb' | 'static';
}

const StorefrontCmsContext = createContext<StorefrontCmsContextValue | undefined>(undefined);

export function StorefrontCmsProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<StorefrontCmsSnapshot>(getDefaultCmsSnapshot);
  const [hydrated, setHydrated] = useState(false);
  const [mongoProducts, setMongoProducts] = useState<Product[]>([]);
  const [mongoNewArrivalProducts, setMongoNewArrivalProducts] = useState<Product[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [mongoCategories, setMongoCategories] = useState<CategoryInfo[]>([]);
  const [categoryDataLoaded, setCategoryDataLoaded] = useState(false);
  const [mongoCollections, setMongoCollections] = useState<AdminCollection[]>([]);

  useEffect(() => {
    setSnapshot(loadCmsSnapshot());
    setHydrated(true);

    let active = true;
    const fetchJson = async <T,>(url: string, label: string): Promise<T> => {
      const response = await fetch(url, { cache: 'no-store' });
      if (!response.ok) {
        throw new Error(`${label} request failed with HTTP ${response.status}.`);
      }
      return (await response.json()) as T;
    };

    const loadProducts = async (newArrivalsOnly = false): Promise<Product[]> => {
      const arrivalQuery = newArrivalsOnly ? '&isNewArrival=true&sort=newest' : '';
      const firstPage = await fetchJson<{
        products: Product[];
        totalPages: number;
        source: 'mongodb' | 'static';
      }>(
        `/api/products?limit=100&page=1&includeInactive=false${arrivalQuery}`,
        newArrivalsOnly ? 'New Arrivals' : 'Product catalog'
      );
      if (firstPage.source !== 'mongodb') {
        throw new Error(
          newArrivalsOnly
            ? 'The live New Arrivals catalog is not connected to MongoDB.'
            : 'The live product catalog is not connected to MongoDB.'
        );
      }

      const products = [...firstPage.products];
      for (let page = 2; page <= firstPage.totalPages; page += 1) {
        const pageData = await fetchJson<{
          products: Product[];
          source: 'mongodb' | 'static';
        }>(
          `/api/products?limit=100&page=${page}&includeInactive=false${arrivalQuery}`,
          newArrivalsOnly ? 'New Arrivals' : 'Product catalog'
        );
        if (pageData.source !== 'mongodb') {
          throw new Error(
            newArrivalsOnly
              ? 'The live New Arrivals catalog is not connected to MongoDB.'
              : 'The live product catalog is not connected to MongoDB.'
          );
        }
        products.push(...pageData.products);
      }
      return products;
    };

    const refreshProducts = async () => {
      setCatalogLoading(true);
      try {
        const [products, newArrivalProducts] = await Promise.all([
          loadProducts(),
          loadProducts(true),
        ]);
        if (active) {
          setMongoProducts(products);
          setMongoNewArrivalProducts(newArrivalProducts);
          setCatalogError(null);
        }
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : 'Could not load the live product catalog.';
        console.error('Failed to load the MongoDB product catalog.', error);
        if (active) {
          setMongoProducts([]);
          setMongoNewArrivalProducts([]);
          setCatalogError(message);
        }
        throw error;
      } finally {
        if (active) setCatalogLoading(false);
      }
    };

    void fetchJson<{ settings: HomepageCategorySettings }>(
      '/api/homepage-categories',
      'Homepage category settings'
    )
      .then(({ settings }) => {
        if (active) {
          setSnapshot((previous) => ({
            ...previous,
            homepageConfig: { ...previous.homepageConfig, ...settings },
          }));
        }
      })
      .catch((error: unknown) => {
        console.error('Failed to load MongoDB homepage category settings.', error);
      });

    void refreshProducts().catch(() => undefined);

    void Promise.all([
      fetchJson<CategoryListResponse>('/api/categories', 'Category catalog'),
      fetchJson<{ collections: Array<{
        id: string;
        name: string;
        slug: string;
        subtitle: string;
        description: string;
        image: string;
        cloudinaryPublicId: string;
        productIds: string[];
        displayOrder: number;
        isActive: boolean;
        featuredOnHome: boolean;
        isBridalCollection: boolean;
        isWeddingOccasion: boolean;
      }>; source: 'mongodb' | 'static' }>('/api/collections', 'Collection catalog'),
    ])
      .then(([categoryData, collectionData]) => {
        if (!active) return;
        if (categoryData.source === 'mongodb') {
          setMongoCategories(categoryData.categories);
        } else {
          throw new Error('The live category catalog is not connected to MongoDB.');
        }
        setCategoryDataLoaded(true);
        if (collectionData.source === 'mongodb') {
          setMongoCollections(
            collectionData.collections.map((collection) => ({
              id: collection.id,
              name: collection.name,
              slug: collection.slug,
              subtitle: collection.subtitle,
              description: collection.description,
              image: collection.image,
              cloudinaryPublicId: collection.cloudinaryPublicId,
              productIds: collection.productIds,
              displayOrder: collection.displayOrder,
              isActive: collection.isActive,
              featuredOnHome: collection.featuredOnHome,
              isBridalCollection: collection.isBridalCollection,
              isWeddingOccasion: collection.isWeddingOccasion,
            }))
          );
        } else {
          throw new Error('The live collection catalog is not connected to MongoDB.');
        }
      })
      .catch((error: unknown) => {
        console.error('Failed to load MongoDB categories or collections.', error);
        if (active) setCategoryDataLoaded(true);
      });

    void fetchJson<{ promoBanners: StorefrontCmsSnapshot['homepageConfig']['promoBanners'] }>(
      '/api/promo-banners',
      'Homepage banners'
    )
      .then(({ promoBanners }) => {
        if (active) {
          setSnapshot((previous) => ({
            ...previous,
            homepageConfig: { ...previous.homepageConfig, promoBanners },
          }));
        }
      })
      .catch((error: unknown) => {
        console.error('Failed to load MongoDB homepage banners.', error);
      });

    const handleSync = (ev: Event) => {
      const customEv = ev as CustomEvent<StorefrontCmsSnapshot | undefined>;
      if (customEv.detail) {
        setSnapshot(customEv.detail);
      } else {
        setSnapshot(loadCmsSnapshot());
      }
      void refreshProducts().catch(() => undefined);
    };

    const handleStorage = (ev: StorageEvent) => {
      if (ev.key === CMS_STORAGE_KEY) {
        setSnapshot(loadCmsSnapshot());
        void refreshProducts().catch(() => undefined);
      }
    };

    const handleCategorySync = () => {
      void fetchJson<CategoryListResponse>('/api/categories', 'Category catalog')
        .then((categoryData) => {
          if (active) {
            setMongoCategories(
              categoryData.source === 'mongodb' ? categoryData.categories : []
            );
            setCategoryDataLoaded(true);
          }
        })
        .catch((error: unknown) => {
          console.error('Failed to refresh MongoDB categories.', error);
        });
    };

    window.addEventListener(CMS_SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleStorage);
    window.addEventListener(CATEGORY_SYNC_EVENT, handleCategorySync);
    return () => {
      active = false;
      window.removeEventListener(CMS_SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(CATEGORY_SYNC_EVENT, handleCategorySync);
    };
  }, []);

  const value = useMemo<StorefrontCmsContextValue>(() => {
    const activeStoreCategories = mongoCategories.filter(
      (category) => category.isActive === true
    );
    const mongoStoreCategories = [...activeStoreCategories].sort(
      (a, b) => (a.sortOrder ?? 0) - (b.sortOrder ?? 0)
    );

    const collectionSource =
      mongoCollections.length > 0 ? mongoCollections : snapshot.collections;
    const activeCollections = collectionSource
      .filter((collection) => collection.isActive)
      .map((collection) => {
        const products = mongoProducts.filter(
          (product) =>
            collection.productIds.includes(product.id) ||
            product.collection === collection.slug ||
            product.collectionSlugs?.includes(collection.slug) === true ||
            product.weddingEvents?.includes(collection.slug) === true
        );
        if (products.length === 0) return null;
        return {
          ...collection,
          productIds: products.map((product) => product.id),
        };
      })
      .filter((collection): collection is AdminCollection => collection !== null)
      .sort((a, b) => a.displayOrder - b.displayOrder);

    const activeStoreCollections = activeCollections.map(adminCollectionToCollectionInfo);

    const publishedProducts = mongoProducts;
    const dynamicCategorySlugs = new Set(
      mongoCategories
        .filter((category) => category.isActive === true)
        .map((category) => category.slug)
    );
    const storefrontProducts = publishedProducts.filter((product) =>
      isStorefrontJewelryProduct(product.gender, product.category, dynamicCategorySlugs)
    );

    return {
      snapshot,
      hydrated,
      catalogLoading,
      catalogError,
      categoryDataLoaded,
      publishedProducts: storefrontProducts,
      newArrivalProducts: mongoNewArrivalProducts.filter((product) =>
        isStorefrontJewelryProduct(product.gender, product.category, dynamicCategorySlugs)
      ),
      activeStoreCategories,
      mongoStoreCategories,
      activeCollections,
      activeStoreCollections,
      homepageConfig: snapshot.homepageConfig,
      contentPages: snapshot.contentPages,
      settings: snapshot.settings,
    };
  }, [
    snapshot,
    hydrated,
    catalogLoading,
    catalogError,
    categoryDataLoaded,
    mongoProducts,
    mongoNewArrivalProducts,
    mongoCategories,
    mongoCollections,
  ]);

  return (
    <StorefrontCmsContext.Provider value={value}>
      {children}
    </StorefrontCmsContext.Provider>
  );
}

export function useStorefrontCms(): StorefrontCmsContextValue {
  const ctx = useContext(StorefrontCmsContext);
  if (!ctx) {
    throw new Error('useStorefrontCms must be used within StorefrontCmsProvider');
  }
  return ctx;
}
