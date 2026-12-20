'use client';

import React, {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from 'react';
import { usePathname } from 'next/navigation';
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
import type { MenuData } from '@/types/menu';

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
  menuData: MenuData | null;
  menuDataError: string | null;
}

interface CategoryListResponse {
  categories: CategoryInfo[];
  source: 'mongodb' | 'static';
}

const StorefrontCmsContext = createContext<StorefrontCmsContextValue | undefined>(undefined);

export function StorefrontCmsProvider({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const activeRef = useRef(true);
  const catalogRequestStartedRef = useRef(false);
  const [snapshot, setSnapshot] = useState<StorefrontCmsSnapshot>(getDefaultCmsSnapshot);
  const [hydrated, setHydrated] = useState(false);
  const [mongoProducts, setMongoProducts] = useState<Product[]>([]);
  const [mongoNewArrivalProducts, setMongoNewArrivalProducts] = useState<Product[]>([]);
  const [catalogLoading, setCatalogLoading] = useState(true);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [mongoCategories, setMongoCategories] = useState<CategoryInfo[]>([]);
  const [categoryDataLoaded, setCategoryDataLoaded] = useState(false);
  const [mongoCollections, setMongoCollections] = useState<AdminCollection[]>([]);
  const [menuData, setMenuData] = useState<MenuData | null>(null);
  const [menuDataError, setMenuDataError] = useState<string | null>(null);

  useEffect(() => {
    let cleanup: (() => void) | undefined;
    const run = () => {
    setSnapshot(loadCmsSnapshot());
    setHydrated(true);

    activeRef.current = true;
    let refreshPromise: Promise<void> | null = null;
    let refreshQueued = false;
    let refreshForce = false;
    const abortController = new AbortController();
    const fetchJson = async <T,>(
      url: string,
      label: string,
      cache: RequestCache = 'default',
      signal: AbortSignal | null = abortController.signal
    ): Promise<T> => {
      const response = await fetch(url, {
        cache,
        signal: signal ?? undefined,
      });
      if (!response.ok) {
        throw new Error(`${label} request failed with HTTP ${response.status}.`);
      }
      return (await response.json()) as T;
    };

    const loadProducts = async (
      newArrivalsOnly = false,
      force = false,
      abortable = true
    ): Promise<Product[]> => {
      const cache: RequestCache = force ? 'no-store' : 'default';
      const arrivalQuery = newArrivalsOnly ? '&isNewArrival=true&sort=newest' : '';
      const firstPage = await fetchJson<{
        products: Product[];
        totalPages: number;
        source: 'mongodb' | 'static';
      }>(
        `/api/products?limit=100&page=1&includeInactive=false${arrivalQuery}`,
        newArrivalsOnly ? 'New Arrivals' : 'Product catalog',
        cache,
        abortable ? abortController.signal : null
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
          newArrivalsOnly ? 'New Arrivals' : 'Product catalog',
          cache,
          abortable ? abortController.signal : null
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

    const runProductRefresh = async (
      force: boolean,
      abortable: boolean
    ): Promise<void> => {
      try {
        const [products, newArrivalProducts] = await Promise.all([
          loadProducts(false, force, abortable),
          loadProducts(true, force, abortable),
        ]);
        if (activeRef.current) {
          setMongoProducts(products);
          setMongoNewArrivalProducts(newArrivalProducts);
          setCatalogError(null);
        }
      } catch (error: unknown) {
        const message =
          error instanceof Error ? error.message : 'Could not load the live product catalog.';
        console.error('Failed to load the MongoDB product catalog.', error);
        if (activeRef.current) setCatalogError(message);
      }
    };

    const refreshProducts = (
      force = false,
      abortable = true
    ): Promise<void> => {
      if (refreshPromise) {
        refreshQueued = true;
        refreshForce ||= force;
        return refreshPromise;
      }

      refreshPromise = (async () => {
        if (activeRef.current) setCatalogLoading(true);
        try {
          do {
            refreshQueued = false;
            const currentForce = refreshForce || force;
            refreshForce = false;
            await runProductRefresh(currentForce, abortable);
          } while (refreshQueued);
        } finally {
          if (activeRef.current) setCatalogLoading(false);
        }
      })().finally(() => {
        refreshPromise = null;
      });
      return refreshPromise;
    };

    void fetchJson<{ settings: HomepageCategorySettings }>(
      '/api/homepage-categories',
      'Homepage category settings'
    )
      .then(({ settings }) => {
        if (activeRef.current) {
          setSnapshot((previous) => ({
            ...previous,
            homepageConfig: { ...previous.homepageConfig, ...settings },
          }));
        }
      })
      .catch((error: unknown) => {
        console.error('Failed to load MongoDB homepage category settings.', error);
      });

    if (pathname !== '/' && !catalogRequestStartedRef.current) {
      catalogRequestStartedRef.current = true;
      void refreshProducts(false, false);
    }

    const loadMenu = () => {
      void fetchJson<MenuData>('/api/menu', 'Managed menu')
        .then((data) => {
          if (activeRef.current) {
            setMenuData(data);
            setMenuDataError(null);
          }
        })
        .catch((error: unknown) => {
          if (activeRef.current) {
            setMenuDataError(
              error instanceof Error ? error.message : 'Could not load storefront menu.'
            );
          }
        });
    };
    loadMenu();

    if (pathname !== '/' && catalogRequestStartedRef.current) {
      void Promise.all([
        fetchJson<CategoryListResponse>(
          '/api/categories',
          'Category catalog',
          'default',
          null
        ),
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
        }>; source: 'mongodb' | 'static' }>(
          '/api/collections',
          'Collection catalog',
          'default',
          null
        ),
      ])
        .then(([categoryData, collectionData]) => {
          if (!activeRef.current) return;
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
          if (activeRef.current) setCategoryDataLoaded(true);
        });
    }

    void fetchJson<{ promoBanners: StorefrontCmsSnapshot['homepageConfig']['promoBanners'] }>(
      '/api/promo-banners',
      'Homepage banners'
    )
      .then(({ promoBanners }) => {
        if (activeRef.current) {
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
      void refreshProducts(true);
    };

    const handleStorage = (ev: StorageEvent) => {
      if (ev.key === CMS_STORAGE_KEY) {
        setSnapshot(loadCmsSnapshot());
        void refreshProducts(true);
      }
    };

    const handleCategorySync = () => {
      loadMenu();
      void fetchJson<CategoryListResponse>('/api/categories', 'Category catalog')
        .then((categoryData) => {
          if (activeRef.current) {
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
    cleanup = () => {
      activeRef.current = false;
      abortController.abort();
      window.removeEventListener(CMS_SYNC_EVENT, handleSync);
      window.removeEventListener('storage', handleStorage);
      window.removeEventListener(CATEGORY_SYNC_EVENT, handleCategorySync);
    };
    };

    const idleId = window.requestIdleCallback(run, { timeout: 1000 });
    return () => {
      window.cancelIdleCallback(idleId);
      cleanup?.();
    };
  }, [pathname]);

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
      menuData,
      menuDataError,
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
    menuData,
    menuDataError,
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
