'use client';

import Link from 'next/link';
import { useEffect, useState } from 'react';
import { ArrowRight, Images, Layers3, Package, Sparkles } from 'lucide-react';
import type { CategoryInfo, Product } from '@/types/store';
import type { StoreCollection } from '@/services/collectionService';
import {
  bridalAdminRequest,
  BridalNotice,
  BridalPageHeader,
} from './BridalAdminShared';

type DashboardData = {
  products: Product[];
  categories: CategoryInfo[];
  occasions: StoreCollection[];
  banners: StoreCollection[];
};

const links = [
  { href: '/admin/bridal/products', label: 'Manage Bridal products', icon: Package },
  { href: '/admin/bridal/categories', label: 'Manage Bridal categories', icon: Layers3 },
  { href: '/admin/bridal/occasions', label: 'Manage wedding occasions', icon: Sparkles },
  { href: '/admin/bridal/banners', label: 'Manage Bridal banners', icon: Images },
];

export default function BridalDashboard() {
  const [data, setData] = useState<DashboardData>({
    products: [],
    categories: [],
    occasions: [],
    banners: [],
  });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    Promise.all([
      bridalAdminRequest<{ products: Product[] }>('/api/admin/bridal/products?limit=100'),
      bridalAdminRequest<{ categories: CategoryInfo[] }>('/api/admin/bridal/categories'),
      bridalAdminRequest<{ occasions: StoreCollection[] }>('/api/admin/bridal/occasions'),
      bridalAdminRequest<{ banners: StoreCollection[] }>('/api/admin/bridal/banners'),
    ])
      .then(([products, categories, occasions, banners]) => {
        if (!active) return;
        setData({
          products: products.products,
          categories: categories.categories,
          occasions: occasions.occasions,
          banners: banners.banners,
        });
      })
      .catch((requestError: unknown) => {
        if (active) {
          setError(requestError instanceof Error ? requestError.message : 'Could not load Bridal dashboard.');
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, []);

  const stats = [
    { title: 'Bridal products', value: data.products.length, detail: `${data.products.filter((item) => item.isActive).length} active`, icon: Package },
    { title: 'Featured products', value: data.products.filter((item) => item.isFeatured).length, detail: 'Shown in Bridal highlights', icon: Sparkles },
    { title: 'Bridal categories', value: data.categories.length, detail: `${data.categories.filter((item) => item.isActive).length} active`, icon: Layers3 },
    { title: 'Wedding occasions', value: data.occasions.length, detail: `${data.banners.length} collection banners`, icon: Images },
  ];

  return (
    <div className="mx-auto max-w-7xl">
      <BridalPageHeader
        title="Bridal Overview"
        description="A dedicated overview for Bridal products, categories, wedding occasions, and collection imagery."
      />
      <BridalNotice error={error} success="" />
      {loading ? (
        <p role="status" className="rounded-2xl border border-[#E8DCCB] bg-white p-8 text-sm text-[#7A5B4C]">Loading Bridal dashboard…</p>
      ) : (
        <>
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
            {stats.map((stat) => {
              const Icon = stat.icon;
              return (
                <article key={stat.title} className="rounded-2xl border border-[#E8DCCB] bg-white p-5 shadow-sm">
                  <div className="flex items-start justify-between">
                    <div>
                      <p className="text-sm text-[#806B5C]">{stat.title}</p>
                      <p className="mt-2 text-3xl font-semibold tabular-nums text-[#3B2117]">{stat.value}</p>
                    </div>
                    <span className="rounded-xl bg-[#FBF2E6] p-3 text-[#9A7138]"><Icon className="h-5 w-5" /></span>
                  </div>
                  <p className="mt-3 text-xs text-[#8A7363]">{stat.detail}</p>
                </article>
              );
            })}
          </div>
          <section className="mt-7 rounded-2xl border border-[#E8DCCB] bg-white p-5 sm:p-6">
            <h2 className="font-serif text-xl font-semibold text-[#3B2117]">Bridal management</h2>
            <div className="mt-4 grid gap-3 md:grid-cols-2">
              {links.map((item) => {
                const Icon = item.icon;
                return (
                  <Link key={item.href} href={item.href} className="group flex items-center justify-between rounded-xl border border-[#EFE5DA] bg-[#FFFCF8] p-4 transition hover:border-[#D8B878] hover:bg-[#FFF8F1]">
                    <span className="flex items-center gap-3">
                      <span className="rounded-lg bg-[#F1E2D1] p-2 text-[#70452C]"><Icon className="h-4 w-4" /></span>
                      <span className="text-sm font-semibold text-[#4C3021]">{item.label}</span>
                    </span>
                    <ArrowRight className="h-4 w-4 text-[#9A7138] transition group-hover:translate-x-1" />
                  </Link>
                );
              })}
            </div>
          </section>
          <section className="mt-7 rounded-2xl border border-[#E8DCCB] bg-white p-5 sm:p-6">
            <div className="flex items-center justify-between gap-3">
              <h2 className="font-serif text-xl font-semibold text-[#3B2117]">Recently added Bridal products</h2>
              <Link href="/admin/bridal/products" className="text-xs font-semibold text-[#70452C] hover:underline">View all</Link>
            </div>
            {data.products.length ? (
              <div className="mt-4 divide-y divide-[#F1E8DE]">
                {data.products.slice(0, 5).map((product) => (
                  <div key={product.id} className="flex items-center gap-3 py-3">
                    <img src={product.image} alt="" className="h-12 w-12 rounded-lg object-cover" />
                    <div className="min-w-0 flex-1">
                      <p className="truncate text-sm font-semibold text-[#3B2117]">{product.name}</p>
                      <p className="mt-0.5 text-xs text-[#8A7363]">{product.sku} · {product.isActive ? 'Active' : 'Inactive'}</p>
                    </div>
                    <Link href="/admin/bridal/products" className="text-xs font-semibold text-[#70452C] hover:underline">Manage</Link>
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-4 rounded-xl bg-[#FFFCF8] p-4 text-sm text-[#806B5C]">No Bridal products have been added yet.</p>
            )}
          </section>
        </>
      )}
    </div>
  );
}
