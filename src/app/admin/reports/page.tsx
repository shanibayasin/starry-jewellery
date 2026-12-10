'use client';

import React, { useMemo, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import {
  formatAdminPkr,
  LAST_7_DAYS_REVENUE,
  LAST_30_DAYS_REVENUE,
  MONTHLY_REVENUE_DATA,
} from '@/data/adminMockData';
import { AdminPageHeader, AdminStatusBadge } from '@/components/admin/AdminUi';

type ReportTab =
  | 'Sales Reports'
  | 'Orders Report'
  | 'Top Products'
  | 'Category Performance'
  | 'Customer Analytics';

type DateRange = 'Last 30 Days' | 'Last 7 Days' | 'This Year';

const REPORT_TABS: ReportTab[] = [
  'Sales Reports',
  'Orders Report',
  'Top Products',
  'Category Performance',
  'Customer Analytics',
];

const DAILY_BARS = [
  { label: 'Nov 10', value: 14500 },
  { label: 'Nov 13', value: 19200 },
  { label: 'Nov 17', value: 24800 },
  { label: 'Nov 20', value: 16800 },
  { label: 'Nov 24', value: 26400 },
  { label: 'Nov 27', value: 22100 },
  { label: 'Dec 1', value: 28900 },
  { label: 'Dec 4', value: 31200 },
  { label: 'Dec 6', value: 24600 },
  { label: 'Dec 8', value: 34200 },
];

export default function AdminReportsPage() {
  const { products, orders, categories, customers } = useAdmin();
  const [activeTab, setActiveTab] = useState<ReportTab>('Sales Reports');
  const [dateRange, setDateRange] = useState<DateRange>('Last 30 Days');

  const topSelling = useMemo(
    () => [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 5),
    [products]
  );

  const maxSold = topSelling[0]?.soldCount ?? 1;

  const barData = useMemo(() => {
    if (dateRange === 'Last 7 Days') {
      return LAST_7_DAYS_REVENUE.map((d) => ({ label: d.label, value: d.revenue }));
    }
    if (dateRange === 'This Year') {
      return MONTHLY_REVENUE_DATA.map((d) => ({ label: d.month, value: d.revenue }));
    }
    return DAILY_BARS;
  }, [dateRange]);

  const maxBar = Math.max(...barData.map((b) => b.value), 1);

  const totalOverviewValue = useMemo(() => {
    if (dateRange === 'Last 7 Days') {
      return LAST_7_DAYS_REVENUE.reduce((acc, d) => acc + d.revenue, 0);
    }
    if (dateRange === 'This Year') {
      return MONTHLY_REVENUE_DATA.reduce((acc, d) => acc + d.revenue, 0);
    }
    return LAST_30_DAYS_REVENUE.reduce((acc, d) => acc + d.revenue, 0) - 93220;
  }, [dateRange]);

  const categoryPerformance = useMemo(() => {
    return categories.slice(0, 8).map((cat) => {
      const catProducts = products.filter((p) => p.category === cat.name);
      const sold = catProducts.reduce((acc, p) => acc + p.soldCount, 0) || cat.productCount * 14;
      const revenue =
        catProducts.reduce((acc, p) => acc + (p.salePrice ?? p.price) * p.soldCount, 0) ||
        cat.productCount * 36500;
      return {
        id: cat.id,
        name: cat.name,
        image: cat.image,
        unitsSold: sold,
        revenue,
      };
    });
  }, [categories, products]);

  return (
    <div className="space-y-5">
      <AdminPageHeader
        title="Reports & Analytics"
        breadcrumbs={[{ label: 'Dashboard', href: '/admin' }, { label: 'Reports' }]}
        actions={
          <select
            value={dateRange}
            onChange={(e) => setDateRange(e.target.value as DateRange)}
            aria-label="Select report range"
            className="rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2 text-xs font-semibold text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
          >
            <option value="Last 30 Days">Last 30 Days</option>
            <option value="Last 7 Days">Last 7 Days</option>
            <option value="This Year">This Year</option>
          </select>
        }
      />

      {/* Tabs Card */}
      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
        <div className="mb-6 flex flex-wrap items-center gap-4 border-b border-[#EFE5DA] pb-3">
          {REPORT_TABS.map((tab) => {
            const active = activeTab === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setActiveTab(tab)}
                className={`relative pb-2 text-xs font-semibold transition cursor-pointer ${
                  active
                    ? 'text-[#3B2117] after:absolute after:bottom-[-13px] after:left-0 after:right-0 after:h-[2.5px] after:rounded-full after:bg-[#5A2E1B]'
                    : 'text-[#8C6D5E] hover:text-[#3B2117]'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Tab 1: Sales Reports (Matching Reference Image Layout) */}
        {activeTab === 'Sales Reports' && (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Sales Overview Bar Chart */}
            <div className="lg:col-span-7 space-y-4">
              <div>
                <h2 className="text-sm font-bold text-[#3B2117]">Sales Overview</h2>
                <div className="mt-1.5 flex items-baseline gap-2.5">
                  <span className="text-2xl font-bold text-[#3B2117] tabular-nums">
                    {formatAdminPkr(totalOverviewValue)}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-xs font-semibold text-[#226A3E] tabular-nums">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    12.5%
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#F2E8DE] bg-[#FAF7F3]/75 p-4">
                <div className="flex items-end justify-between gap-2 h-52 pt-4">
                  {barData.map((bar) => {
                    const heightPct = Math.max(12, Math.round((bar.value / maxBar) * 100));
                    return (
                      <div
                        key={bar.label}
                        className="flex flex-1 flex-col items-center justify-end h-full gap-2 group"
                      >
                        <div className="relative w-full max-w-[26px] flex-1 flex items-end">
                          <div
                            title={`${bar.label}: ${formatAdminPkr(bar.value)}`}
                            style={{ height: `${heightPct}%` }}
                            className="w-full rounded-t-md bg-gradient-to-t from-[#5A2E1B] to-[#C69963] group-hover:from-[#462214] group-hover:to-[#D8B878] transition-all"
                          />
                        </div>
                        <span className="text-[10px] font-medium text-[#7A5B4C] truncate max-w-full">
                          {bar.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            </div>

            {/* Top Selling Products */}
            <div className="lg:col-span-5 space-y-4">
              <h2 className="text-sm font-bold text-[#3B2117]">Top Selling Products</h2>
              <div className="space-y-3">
                {topSelling.slice(0, 4).map((item) => {
                  const pct = Math.max(20, Math.round((item.soldCount / maxSold) * 100));
                  return (
                    <div
                      key={item.id}
                      className="flex items-center gap-3 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3]/60 p-3"
                    >
                      <img
                        src={item.images[0]}
                        alt={item.name}
                        referrerPolicy="no-referrer"
                        className="h-12 w-12 shrink-0 rounded-xl object-cover border border-[#EAE0D5]"
                      />
                      <div className="min-w-0 flex-1">
                        <p className="truncate text-xs font-bold text-[#3B2117]">
                          {item.name}
                        </p>
                        <p className="text-[11px] text-[#7A5B4C] tabular-nums">
                          {item.soldCount.toLocaleString('en-PK')} sold
                        </p>
                        <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-[#EFE2D3]">
                          <div
                            style={{ width: `${pct}%` }}
                            className="h-full rounded-full bg-[#C69963]"
                          />
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Orders Report */}
        {activeTab === 'Orders Report' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#EFE5DA] text-[#7A5B4C]">
                  <th className="py-2.5 pr-3 font-semibold">Order ID</th>
                  <th className="py-2.5 pr-3 font-semibold">Customer</th>
                  <th className="py-2.5 pr-3 font-semibold">City</th>
                  <th className="py-2.5 pr-3 font-semibold">Payment</th>
                  <th className="py-2.5 pr-3 font-semibold">Total</th>
                  <th className="py-2.5 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5ECE2]">
                {orders.map((ord) => (
                  <tr key={ord.id}>
                    <td className="py-3 pr-3 font-bold tabular-nums">{ord.id}</td>
                    <td className="py-3 pr-3">{ord.customerName}</td>
                    <td className="py-3 pr-3 text-[#7A5B4C]">{ord.city}</td>
                    <td className="py-3 pr-3">{ord.paymentMethod}</td>
                    <td className="py-3 pr-3 font-semibold tabular-nums">
                      {formatAdminPkr(ord.total)}
                    </td>
                    <td className="py-3">
                      <AdminStatusBadge status={ord.status} />
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 3: Top Products */}
        {activeTab === 'Top Products' && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {topSelling.map((p, index) => (
              <div
                key={p.id}
                className="flex items-center justify-between gap-3 rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-3.5"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-[#5A2E1B] text-xs font-bold text-[#FFF8F1] tabular-nums">
                    #{index + 1}
                  </span>
                  <img
                    src={p.images[0]}
                    alt={p.name}
                    referrerPolicy="no-referrer"
                    className="h-11 w-11 rounded-xl object-cover border border-[#EAE0D5]"
                  />
                  <div>
                    <p className="text-xs font-bold text-[#3B2117]">{p.name}</p>
                    <p className="text-[11px] text-[#7A5B4C]">{p.category}</p>
                  </div>
                </div>
                <div className="text-right tabular-nums">
                  <p className="text-xs font-bold text-[#5A2E1B]">
                    {p.soldCount.toLocaleString('en-PK')} sold
                  </p>
                  <p className="text-[11px] text-[#7A5B4C]">
                    {formatAdminPkr(p.salePrice ?? p.price)}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Tab 4: Category Performance */}
        {activeTab === 'Category Performance' && (
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#EFE5DA] text-[#7A5B4C]">
                  <th className="py-2.5 pr-3 font-semibold">Category</th>
                  <th className="py-2.5 pr-3 font-semibold">Units Sold</th>
                  <th className="py-2.5 font-semibold text-right">Estimated Revenue</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5ECE2]">
                {categoryPerformance.map((row) => (
                  <tr key={row.id}>
                    <td className="py-3 pr-3">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={row.image}
                          alt={row.name}
                          referrerPolicy="no-referrer"
                          className="h-9 w-9 rounded-lg object-cover border border-[#EAE0D5]"
                        />
                        <span className="font-semibold text-[#3B2117]">{row.name}</span>
                      </div>
                    </td>
                    <td className="py-3 pr-3 font-medium tabular-nums">
                      {row.unitsSold.toLocaleString('en-PK')}
                    </td>
                    <td className="py-3 text-right font-bold text-[#5A2E1B] tabular-nums">
                      {formatAdminPkr(row.revenue)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {/* Tab 5: Customer Analytics */}
        {activeTab === 'Customer Analytics' && (
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {customers.map((c) => (
              <div
                key={c.id}
                className="rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-4 space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <p className="text-xs font-bold text-[#3B2117]">{c.name}</p>
                  <AdminStatusBadge status={c.status} />
                </div>
                <p className="text-[11px] text-[#7A5B4C]">{c.city}</p>
                <div className="pt-2 flex items-center justify-between text-xs border-t border-[#EAE0D5] tabular-nums">
                  <span className="text-[#7A5B4C]">{c.totalOrders} orders</span>
                  <span className="font-bold text-[#5A2E1B]">
                    {formatAdminPkr(c.totalSpending)}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
