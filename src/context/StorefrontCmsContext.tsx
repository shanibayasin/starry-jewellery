'use client';

import React, { createContext, useContext, useEffect, useMemo, useState } from 'react';
import {
  CMS_STORAGE_KEY,
  CMS_SYNC_EVENT,
  adminCategoryToCategoryInfo,
  adminCollectionToCollectionInfo,
  getApprovedReviews,
  getDefaultCmsSnapshot,
  getPublishedStoreProducts,
  loadCmsSnapshot,
} from '@/lib/storefrontSync';
import type {
  AdminCategory,
  AdminCollection,
  AdminContentPage,
  AdminHomepageConfig,
  AdminSettings,
  StorefrontCmsSnapshot,
} from '@/types/admin';
import type { CategoryInfo, CollectionInfo, Product, ReviewItem } from '@/types/store';

interface StorefrontCmsContextValue {
  snapshot: StorefrontCmsSnapshot;
  hydrated: boolean;
  publishedProducts: Product[];
  activeCategories: AdminCategory[];
  activeStoreCategories: CategoryInfo[];
  activeCollections: AdminCollection[];
  activeStoreCollections: CollectionInfo[];
  approvedReviews: ReviewItem[];
  homepageConfig: AdminHomepageConfig;
  contentPages: AdminContentPage[];
  settings: AdminSettings;
}

const StorefrontCmsContext = createContext<StorefrontCmsContextValue | undefined>(undefined);

export function StorefrontCmsProvider({ children }: { children: React.ReactNode }) {
  const [snapshot, setSnapshot] = useState<StorefrontCmsSnapshot>(getDefaultCmsSnapshot);
  const [hydrated, setHydrated] = useState(false);
  const [mongoProducts, setMongoProducts] = useState<Product[]>([]);
  const [mongoCategories, setMongoCategories] = useState<CategoryInfo[]>([]);
  const [mongoCollections, setMongoCollections] = useState<AdminCollection[]>([]);

  useEffect(() => {
    setSnapshot(loadCmsSnapshot());
    setHydrated(true);

    void Promise.all([
      fetch('/api/products?limit=100&includeInactive=false', { cache: 'no-store' }).then((r) =>
        r.ok ? r.json() : { products: [] }
      ),
      fetch('/api/categories', { cache: 'no-store' }).then((r) =>
        r.ok ? r.json() : { categories: [] }
      ),
      fetch('/api/collections', { cache: 'no-store' }).then((r) =>
        r.ok ? r.json() : { collections: [] }
      ),
    ])
      .then(([productData, categoryData, collectionData]) => {
        if (Array.isArray(productData.products)) {
          setMongoProducts(productData.products as Product[]);
        }
        if (Array.isArray(categoryData.categories)) {
          setMongoCategories(categoryData.categories as CategoryInfo[]);
        }
        if (Array.isArray(collectionData.collections)) {
          setMongoCollections(
            collectionData.collections.map((collection: {
              id: string;
              name: string;
              slug: string;
              subtitle: string;
              description: string;
              image: string;
              productIds: string[];
              displayOrder: number;
              isActive: boolean;
              featuredOnHome: boolean;
            }) => ({
              id: collection.id,
              name: collection.name,
              slug: collection.slug,
              subtitle: collection.subtitle,
              description: collection.description,
              image: collection.image,
              productIds: collection.productIds,
              displayOrder: collection.displayOrder,
              isActive: collection.isActive,
              featuredOnHome: collection.featuredOnHome,
            }))
          );
        }
      })
      .catch(() => {
        // Preserve the existing CMS snapshot when database requests fail.
      });

    const handleSync = (ev: Event) => {
      const customEv = ev as CustomEvent<StorefrontCmsSnapshot | undefined>;
      if (customEv.detail) {
        setSnapshot(customEv.detail);
      } else {
        setSnapshot(loadCmsSnapshot());
      }
    };

    const handleStorage = (ev: StorageEvent) => {
      if (ev.key === CMS_STORAGE_KEY) {
        setSnapshot(loadCmsSnapshot());
      }
    };

    window.addEventListener(CMS_SYNC_EVENT, handleSync);
    window.addEventListener('storage', handleStorage);
    return () => {
      window.removeEventListener(CMS_SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleStorage);
    };
  }, []);

  const value = useMemo<StorefrontCmsContextValue>(() => {
    const activeCategories = [...snapshot.categories]
      .filter((c) => c.isActive)
      .sort((a, b) => a.displayOrder - b.displayOrder);

    const activeStoreCategories =
      mongoCategories.length > 0
        ? mongoCategories.filter((category) => category.isActive !== false)
        : activeCategories.map((category) =>
            adminCategoryToCategoryInfo(category, snapshot.products)
          );

    const activeCollections = mongoCollections.length > 0
      ? mongoCollections.filter((collection) => collection.isActive)
      : [...snapshot.collections].filter((collection) => collection.isActive).sort((a, b) => a.displayOrder - b.displayOrder);

    const activeStoreCollections = activeCollections.map(adminCollectionToCollectionInfo);

    const publishedProducts =
      mongoProducts.length > 0 ? mongoProducts : getPublishedStoreProducts(snapshot);
    const approvedReviews = getApprovedReviews(snapshot);

    return {
      snapshot,
      hydrated,
      publishedProducts,
      activeCategories,
      activeStoreCategories,
      activeCollections,
      activeStoreCollections,
      approvedReviews,
      homepageConfig: snapshot.homepageConfig,
      contentPages: snapshot.contentPages,
      settings: snapshot.settings,
    };
  }, [snapshot, hydrated, mongoProducts, mongoCategories, mongoCollections]);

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
