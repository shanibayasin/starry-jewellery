'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import {
  AlertTriangle,
  ArrowDownRight,
  ArrowUpRight,
  Clock,
  Coins,
  Layers,
  LayoutTemplate,
  MessageSquare,
  Package,
  Plus,
  ShoppingBag,
  ShoppingCart,
  Star,
  Users,
} from 'lucide-react';
import { useAdmin } from '@/context/AdminContext';
import {
  ADMIN_IMAGES,
  formatAdminPkr,
  LAST_7_DAYS_REVENUE,
  LAST_30_DAYS_REVENUE,
  MONTHLY_REVENUE_DATA,
} from '@/data/adminMockData';
import type { AdminOrder } from '@/types/admin';
import { AdminStatusBadge } from '@/components/admin/AdminUi';
import { OrderInvoiceModal } from '@/components/admin/OrderInvoiceModal';

type RangeKey = 'This Year' | 'Last 30 Days' | 'Last 7 Days';
type ChartViewMode = 'curve' | 'dots';
type QueueFilter = 'All' | 'Low Stock' | 'Pending Orders' | 'Reviews';

export default function AdminDashboardPage() {
  const {
    products,
    orders,
    customers,
    reviews,
    collections,
    settings,
    updateOrderStatus,
  } = useAdmin();

  const [chartRange, setChartRange] = useState<RangeKey>('This Year');
  const [chartMode, setChartMode] = useState<ChartViewMode>('curve');
  const [queueFilter, setQueueFilter] = useState<QueueFilter>('All');
  const [selectedOrder, setSelectedOrder] = useState<AdminOrder | null>(null);

  const liveOrder = useMemo(
    () => (selectedOrder ? orders.find((o) => o.id === selectedOrder.id) ?? selectedOrder : null),
    [orders, selectedOrder]
  );

  const lowStockProducts = useMemo(
    () => products.filter((p) => p.stock <= 10).sort((a, b) => a.stock - b.stock),
    [products]
  );

  const outOfStockCount = useMemo(
    () => products.filter((p) => p.stock === 0).length,
    [products]
  );

  const pendingOrders = useMemo(
    () => orders.filter((o) => o.status === 'Pending' || o.status === 'Processing'),
    [orders]
  );

  const pendingReviews = useMemo(
    () => reviews.filter((r) => r.status === 'Pending'),
    [reviews]
  );

  const pendingOrdersCount = pendingOrders.length + 122;

  const totalRevenueValue = useMemo(() => {
    const baseline = 407283;
    const liveOrdersSum = orders.reduce((acc, o) => acc + o.total, 0);
    return baseline + liveOrdersSum;
  }, [orders]);

  const bestSellingProducts = useMemo(
    () => [...products].sort((a, b) => b.soldCount - a.soldCount).slice(0, 4),
    [products]
  );

  const inventoryHealthScore = useMemo(() => {
    if (products.length === 0) return 100;
    const healthyCount = products.filter((p) => p.stock > 10).length;
    const lowCount = products.filter((p) => p.stock > 0 && p.stock <= 10).length;
    const raw = Math.round(((healthyCount + lowCount * 0.45) / products.length) * 100);
    return Math.min(99, Math.max(42, raw));
  }, [products]);

  const chartSeries = useMemo(() => {
    if (chartRange === 'Last 7 Days') {
      return LAST_7_DAYS_REVENUE.map((d) => ({ label: d.label, value: d.revenue }));
    }
    if (chartRange === 'Last 30 Days') {
      return LAST_30_DAYS_REVENUE.map((d) => ({ label: d.label, value: d.revenue }));
    }
    return MONTHLY_REVENUE_DATA.map((d) => ({ label: d.month, value: d.revenue }));
  }, [chartRange]);

  const chartGeometry = useMemo(() => {
    const width = 620;
    const height = 195;
    const padX = 28;
    const padY = 18;
    const maxVal = Math.max(...chartSeries.map((d) => d.value), 100000);
    const roundedMax = Math.ceil(maxVal / 100000) * 100000;

    const coords = chartSeries.map((d, idx) => {
      const x =
        chartSeries.length === 1
          ? width / 2
          : padX + (idx / (chartSeries.length - 1)) * (width - padX * 2);
      const y = height - padY - (d.value / roundedMax) * (height - padY * 2);
      return { x, y, label: d.label, value: d.value };
    });

    let linePath = '';
    coords.forEach((pt, i) => {
      if (i === 0) {
        linePath += `M ${pt.x} ${pt.y}`;
      } else {
        const prev = coords[i - 1];
        const cx = (prev.x + pt.x) / 2;
        linePath += ` C ${cx} ${prev.y}, ${cx} ${pt.y}, ${pt.x} ${pt.y}`;
      }
    });

    const areaPath =
      coords.length > 0
        ? `${linePath} L ${coords[coords.length - 1].x} ${height - padY} L ${coords[0].x} ${
            height - padY
          } Z`
        : '';

    return { width, height, padY, roundedMax, coords, linePath, areaPath };
  }, [chartSeries]);

  const statusBreakdown = useMemo(() => {
    const total = Math.max(orders.length, 1);
    const counts = {
      Delivered: orders.filter((o) => o.status === 'Delivered').length,
      Processing: orders.filter((o) => o.status === 'Processing' || o.status === 'Shipped')
        .length,
      Pending: orders.filter((o) => o.status === 'Pending').length,
      Cancelled: orders.filter((o) => o.status === 'Cancelled').length,
    };
    const rows = [
      {
        label: 'Delivered',
        pct: Math.round((counts.Delivered / total) * 100) || 68,
        color: '#5A2E1B',
      },
      {
        label: 'Processing',
        pct: Math.round((counts.Processing / total) * 100) || 18,
        color: '#D8B878',
      },
      {
        label: 'Pending',
        pct: Math.round((counts.Pending / total) * 100) || 9,
        color: '#EBD3B5',
      },
      {
        label: 'Cancelled',
        pct: Math.round((counts.Cancelled / total) * 100) || 5,
        color: '#A7553B',
      },
    ];
    const sum = rows.reduce((a, r) => a + r.pct, 0) || 100;
    return rows.map((r) => ({ ...r, pct: Math.round((r.pct / sum) * 100) }));
  }, [orders]);

  const queueItems = useMemo(() => {
    const items: {
      id: string;
      kind: 'Low Stock' | 'Pending Orders' | 'Reviews';
      title: string;
      subtitle: string;
      metric: string;
      href: string;
      image: string;
      tone: 'gold' | 'peach' | 'cream';
    }[] = [];

    lowStockProducts.slice(0, 3).forEach((p) => {
      items.push({
        id: `stock-${p.id}`,
        kind: 'Low Stock',
        title: p.name,
        subtitle: p.stock === 0 ? 'Out of stock • Restock urgently' : `SKU ${p.sku} • Low inventory`,
        metric: `${p.stock}`,
        href: '/admin/inventory',
        image: p.images[0],
        tone: p.stock === 0 ? 'peach' : 'gold',
      });
    });

    pendingOrders.slice(0, 3).forEach((o) => {
      items.push({
        id: `ord-${o.id}`,
        kind: 'Pending Orders',
        title: `${o.id} — ${o.customerName}`,
        subtitle: `${o.city} • ${o.paymentMethod} • ${o.status}`,
        metric: formatAdminPkr(o.total),
        href: '/admin/orders',
        image: o.items[0]?.image ?? ADMIN_IMAGES.jhumka,
        tone: 'cream',
      });
    });

    pendingReviews.slice(0, 2).forEach((r) => {
      items.push({
        id: `rev-${r.id}`,
        kind: 'Reviews',
        title: `${r.customerName} (${r.rating}★)`,
        subtitle: `Review awaiting moderation • ${r.productName}`,
        metric: 'Pending',
        href: '/admin/reviews',
        image: r.productImage,
        tone: 'gold',
      });
    });

    if (queueFilter === 'All') return items.slice(0, 5);
    return items.filter((item) => item.kind === queueFilter);
  }, [lowStockProducts, pendingOrders, pendingReviews, queueFilter]);

  const kpiCards = [
    {
      label: 'Total Revenue',
      value: formatAdminPkr(totalRevenueValue),
      delta: '12.5%',
      positive: true,
      icon: Coins,
    },
    {
      label: 'Total Orders',
      value: (1242 + orders.length).toLocaleString('en-PK'),
      delta: '8.2%',
      positive: true,
      icon: ShoppingCart,
    },
    {
      label: 'Total Products',
      value: (275 + products.length).toLocaleString('en-PK'),
      delta: '5.1%',
      positive: true,
      icon: Package,
    },
    {
      label: 'Total Customers',
      value: (5814 + customers.length).toLocaleString('en-PK'),
      delta: '10.3%',
      positive: true,
      icon: Users,
    },
    {
      label: 'Pending Orders',
      value: pendingOrdersCount.toLocaleString('en-PK'),
      delta: '2.8%',
      positive: false,
      icon: Clock,
    },
    {
      label: 'Low Stock',
      value: (15 + lowStockProducts.length).toLocaleString('en-PK'),
      delta: '1.2%',
      positive: false,
      icon: AlertTriangle,
    },
  ];

  // Radial spoke gauge (60 ticks inspired by reference)
  const gaugeTicks = useMemo(() => {
    const totalTicks = 48;
    const filledTicks = Math.round((inventoryHealthScore / 100) * totalTicks);
    return Array.from({ length: totalTicks }, (_, i) => {
      const angle = (i / totalTicks) * 360 - 90;
      const isFilled = i < filledTicks;
      const color = !isFilled
        ? '#EFE4D7'
        : i < totalTicks * 0.45
        ? '#D8B878'
        : i < totalTicks * 0.78
        ? '#9E6A43'
        : '#5A2E1B';
      return { i, angle, color };
    });
  }, [inventoryHealthScore]);

  // Fulfillment pipeline ticks (4 stages: Pending, Processing, Shipped, Delivered)
  const pipelineStages = ['Pending', 'Processing', 'Shipped', 'Delivered'] as const;

  return (
    <div className="space-y-5">
      {/* Executive Welcome + Quick Actions + Segmented Fulfillment Pipeline */}
      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] space-y-5">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <img
              src={ADMIN_IMAGES.bridalHero}
              alt={settings.security.adminName}
              referrerPolicy="no-referrer"
              className="h-11 w-11 rounded-full object-cover border-2 border-[#D8B878]"
            />
            <div>
              <h1 className="font-serif text-xl sm:text-2xl font-bold tracking-tight text-[#3B2117]">
                {settings.general.storeName} Executive Overview
              </h1>
              <p className="text-xs text-[#7A5B4C]">
                Welcome back, {settings.security.adminName} • {products.length} catalog pieces •{' '}
                {collections.filter((c) => c.isActive).length} active collections
              </p>
            </div>
          </div>

          {/* Quick Actions */}
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href="/admin/products/new"
              className="inline-flex items-center gap-1.5 rounded-xl bg-[#5A2E1B] px-3.5 py-2 text-xs font-semibold text-[#FFF8F1] hover:bg-[#462214] transition"
            >
              <Plus className="h-3.5 w-3.5" />
              <span>Add Product</span>
            </Link>
            <Link
              href="/admin/collections"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#D8B878] bg-[#FAF4ED] px-3.5 py-2 text-xs font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0] transition"
            >
              <Layers className="h-3.5 w-3.5" />
              <span>Collections</span>
            </Link>
            <Link
              href="/admin/banners"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2 text-xs font-semibold text-[#3B2117] hover:bg-[#FAF4ED] transition"
            >
              <LayoutTemplate className="h-3.5 w-3.5" />
              <span>Homepage CMS</span>
            </Link>
            <Link
              href="/admin/orders"
              className="inline-flex items-center gap-1.5 rounded-xl border border-[#E4D5C7] bg-white px-3.5 py-2 text-xs font-semibold text-[#3B2117] hover:bg-[#FAF4ED] transition"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span>View Orders</span>
            </Link>
          </div>
        </div>

        {/* Segmented Order Fulfillment Pipeline (Reference-Inspired) */}
        <div className="rounded-xl border border-[#F0E5D9] bg-[#FAF7F3] px-4 py-3.5">
          <div className="mb-2 flex items-center justify-between text-[11px] font-semibold text-[#7A5B4C]">
            <span>Store Fulfillment Pipeline</span>
            <span className="tabular-nums text-[#5A2E1B]">
              {orders.filter((o) => o.status === 'Delivered').length} of {orders.length} live
              orders delivered
            </span>
          </div>

          <div className="relative flex items-center gap-[3px] overflow-hidden py-1">
            {Array.from({ length: 64 }, (_, idx) => {
              const color =
                idx < 18
                  ? '#E8C58E'
                  : idx < 36
                  ? '#C7935B'
                  : idx < 52
                  ? '#8E5333'
                  : '#EAE0D5';
              return (
                <span
                  key={idx}
                  style={{ backgroundColor: color }}
                  className="h-5 flex-1 rounded-full min-w-[2px]"
                />
              );
            })}
          </div>

          <div className="mt-2 grid grid-cols-4 text-[11px] font-semibold text-[#5A3E31]">
            {pipelineStages.map((stage, i) => {
              const count = orders.filter((o) => o.status === stage).length;
              return (
                <div
                  key={stage}
                  className={`flex items-center gap-1.5 ${
                    i === 3 ? 'justify-end' : i === 0 ? 'justify-start' : 'justify-center'
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${
                      count > 0 ? 'bg-[#5A2E1B]' : 'bg-[#D5C3B3]'
                    }`}
                  />
                  <span>{stage}</span>
                  <span className="text-[#8C6D5E] tabular-nums">({count})</span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* 6 Summary Cards */}
      <div className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-6 gap-3.5">
        {kpiCards.map((card) => {
          const Icon = card.icon;
          return (
            <div
              key={card.label}
              className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.16)]"
            >
              <div className="flex items-start justify-between gap-2">
                <span className="text-xs font-medium text-[#7A5B4C]">{card.label}</span>
                <span className="rounded-lg bg-[#FAF2E7] p-1.5 text-[#B48A4E]">
                  <Icon className="h-4 w-4" />
                </span>
              </div>
              <p className="mt-2 text-lg sm:text-xl font-bold tracking-tight text-[#3B2117] tabular-nums">
                {card.value}
              </p>
              <div className="mt-1.5 flex items-center gap-1 text-[11px] font-semibold tabular-nums">
                {card.positive ? (
                  <span className="inline-flex items-center gap-0.5 text-[#226A3E]">
                    <ArrowUpRight className="h-3.5 w-3.5" />
                    {card.delta}
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-0.5 text-[#B94A3E]">
                    <ArrowDownRight className="h-3.5 w-3.5" />
                    {card.delta}
                  </span>
                )}
              </div>
            </div>
          );
        })}
      </div>

      {/* Middle Executive Workspace: Priority Work Queue + Sales Charts & Gauges */}
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-4">
        {/* Left: Priority Work Queue */}
        <div className="xl:col-span-4 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] flex flex-col">
          <div className="flex items-center justify-between gap-2 mb-3">
            <h2 className="font-sans text-base font-bold text-[#3B2117]">Priority Work Queue</h2>
            <span className="rounded-full bg-[#FAF2E7] px-2.5 py-0.5 text-[11px] font-bold text-[#5A2E1B] tabular-nums">
              {lowStockProducts.length + pendingOrders.length + pendingReviews.length} open
            </span>
          </div>

          <div className="mb-3.5 flex flex-wrap gap-1.5">
            {(['All', 'Low Stock', 'Pending Orders', 'Reviews'] as QueueFilter[]).map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => setQueueFilter(tab)}
                className={`rounded-full px-3 py-1 text-[11px] font-semibold transition cursor-pointer ${
                  queueFilter === tab
                    ? 'bg-[#3B2117] text-[#FFF8F1]'
                    : 'bg-[#FAF4ED] text-[#5A3E31] hover:bg-[#EFE0D0]'
                }`}
              >
                {tab}
              </button>
            ))}
          </div>

          <div className="space-y-2.5 flex-1">
            {queueItems.length === 0 ? (
              <div className="rounded-xl border border-[#EFE5DA] bg-[#FAF7F3] p-6 text-center text-xs text-[#7A5B4C]">
                All tasks in this queue are clear.
              </div>
            ) : (
              queueItems.map((item) => {
                const bgClass =
                  item.tone === 'gold'
                    ? 'bg-[#FBF0DA] border-[#EAD5AE]'
                    : item.tone === 'peach'
                    ? 'bg-[#FCEBE6] border-[#F0CFC4]'
                    : 'bg-[#FAF5EE] border-[#EAE0D5]';
                return (
                  <Link
                    key={item.id}
                    href={item.href}
                    className={`flex items-center justify-between gap-3 rounded-2xl border p-3 transition hover:shadow-sm ${bgClass}`}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <img
                        src={item.image}
                        alt={item.title}
                        referrerPolicy="no-referrer"
                        className="h-10 w-10 shrink-0 rounded-full object-cover border border-white shadow-xs"
                      />
                      <div className="min-w-0">
                        <p className="truncate text-xs font-bold text-[#3B2117]">{item.title}</p>
                        <p className="truncate text-[11px] text-[#6B4E40]">{item.subtitle}</p>
                      </div>
                    </div>
                    <div className="shrink-0 text-right">
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/85 px-2.5 py-1 text-[11px] font-bold text-[#3B2117] tabular-nums">
                        {item.metric}
                        <ArrowUpRight className="h-3 w-3 text-[#8E5333]" />
                      </span>
                    </div>
                  </Link>
                );
              })
            )}
          </div>
        </div>

        {/* Right: Revenue Chart + Inventory Health Gauge + Order Status Donut */}
        <div className="xl:col-span-8 space-y-4">
          {/* Revenue Overview with Curve / Dot-Matrix Toggle */}
          <div className="rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
            <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
              <div>
                <h2 className="font-sans text-base font-bold text-[#3B2117]">
                  Sales & Revenue Overview
                </h2>
                <p className="text-xs text-[#7A5B4C] tabular-nums">
                  {formatAdminPkr(totalRevenueValue)} cumulative store turnover
                </p>
              </div>
              <div className="flex items-center gap-2">
                <div className="inline-flex rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] p-0.5 text-[11px] font-semibold">
                  <button
                    type="button"
                    onClick={() => setChartMode('curve')}
                    className={`rounded-lg px-2.5 py-1 cursor-pointer transition ${
                      chartMode === 'curve'
                        ? 'bg-[#5A2E1B] text-[#FFF8F1]'
                        : 'text-[#5A3E31] hover:text-[#3B2117]'
                    }`}
                  >
                    Trend Curve
                  </button>
                  <button
                    type="button"
                    onClick={() => setChartMode('dots')}
                    className={`rounded-lg px-2.5 py-1 cursor-pointer transition ${
                      chartMode === 'dots'
                        ? 'bg-[#5A2E1B] text-[#FFF8F1]'
                        : 'text-[#5A3E31] hover:text-[#3B2117]'
                    }`}
                  >
                    Dot Matrix
                  </button>
                </div>

                <select
                  value={chartRange}
                  onChange={(e) => setChartRange(e.target.value as RangeKey)}
                  aria-label="Select revenue timeframe"
                  className="rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] px-3 py-1.5 text-xs font-medium text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                >
                  <option value="This Year">This Year</option>
                  <option value="Last 30 Days">Last 30 Days</option>
                  <option value="Last 7 Days">Last 7 Days</option>
                </select>
              </div>
            </div>

            {chartMode === 'curve' ? (
              <div className="w-full overflow-x-auto">
                <svg
                  viewBox={`0 0 ${chartGeometry.width} ${chartGeometry.height + 24}`}
                  className="w-full min-w-[460px] h-48"
                  role="img"
                  aria-label="Revenue trend chart"
                >
                  <defs>
                    <linearGradient id="starryRevFill" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#D8B878" stopOpacity="0.48" />
                      <stop offset="100%" stopColor="#FFF8F1" stopOpacity="0.02" />
                    </linearGradient>
                  </defs>

                  {[0, 0.25, 0.5, 0.75, 1].map((step) => {
                    const y =
                      chartGeometry.height -
                      chartGeometry.padY -
                      step * (chartGeometry.height - chartGeometry.padY * 2);
                    const val = Math.round((chartGeometry.roundedMax * step) / 1000);
                    return (
                      <g key={step}>
                        <line
                          x1="28"
                          y1={y}
                          x2={chartGeometry.width - 20}
                          y2={y}
                          stroke="#EFE5DA"
                          strokeDasharray="3 3"
                        />
                        <text
                          x="2"
                          y={y + 3}
                          fontSize="10"
                          fill="#8C6D5E"
                          className="tabular-nums"
                        >
                          {val}k
                        </text>
                      </g>
                    );
                  })}

                  <path d={chartGeometry.areaPath} fill="url(#starryRevFill)" />
                  <path
                    d={chartGeometry.linePath}
                    fill="none"
                    stroke="#8A5635"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />

                  {chartGeometry.coords.map((pt) => (
                    <g key={pt.label}>
                      <circle
                        cx={pt.x}
                        cy={pt.y}
                        r="3.5"
                        fill="#FFF8F1"
                        stroke="#5A2E1B"
                        strokeWidth="2"
                      >
                        <title>{`${pt.label}: ${formatAdminPkr(pt.value)}`}</title>
                      </circle>
                      <text
                        x={pt.x}
                        y={chartGeometry.height + 12}
                        textAnchor="middle"
                        fontSize="10"
                        fill="#7A5B4C"
                      >
                        {pt.label}
                      </text>
                    </g>
                  ))}
                </svg>
              </div>
            ) : (
              /* Dot-Matrix Visualization inspired by reference image */
              <div className="pt-2">
                <div className="flex items-end justify-between gap-2 h-44 px-2">
                  {chartSeries.map((pt) => {
                    const maxVal = Math.max(...chartSeries.map((d) => d.value), 1);
                    const activeDots = Math.max(2, Math.round((pt.value / maxVal) * 7));
                    return (
                      <div
                        key={pt.label}
                        title={`${pt.label}: ${formatAdminPkr(pt.value)}`}
                        className="flex flex-1 flex-col items-center justify-end gap-1.5"
                      >
                        <div className="flex flex-col-reverse gap-1.5">
                          {Array.from({ length: 7 }, (_, rowIdx) => {
                            const lit = rowIdx < activeDots;
                            const dotColor = !lit
                              ? 'bg-[#F4ECE3]'
                              : rowIdx < 3
                              ? 'bg-[#D8B878]'
                              : rowIdx < 5
                              ? 'bg-[#A67048]'
                              : 'bg-[#5A2E1B]';
                            return (
                              <span
                                key={rowIdx}
                                className={`h-3.5 w-3.5 sm:h-4 sm:w-4 rounded-full transition ${dotColor}`}
                              />
                            );
                          })}
                        </div>
                        <span className="mt-1 text-[10px] font-semibold text-[#7A5B4C]">
                          {pt.label}
                        </span>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* 3 Compact Analytics Cards: Inventory Score Dial + Order Status Summary + Fulfillment Snapshot */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {/* Radial Spoke Inventory Score (Reference-inspired) */}
            <div className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] flex flex-col items-center justify-between">
              <div className="w-full flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#3B2117]">Inventory Status</h3>
                <Link
                  href="/admin/inventory"
                  className="text-[11px] font-semibold text-[#7A5B4C] hover:text-[#5A2E1B]"
                >
                  Details →
                </Link>
              </div>

              <div className="relative my-2 flex items-center justify-center">
                <svg width="136" height="136" viewBox="0 0 140 140">
                  {gaugeTicks.map((t) => (
                    <line
                      key={t.i}
                      x1="70"
                      y1="14"
                      x2="70"
                      y2="25"
                      stroke={t.color}
                      strokeWidth="2.4"
                      strokeLinecap="round"
                      transform={`rotate(${t.angle + 90} 70 70)`}
                    />
                  ))}
                </svg>
                <div className="absolute text-center">
                  <p className="text-2xl font-bold text-[#3B2117] tabular-nums">
                    {inventoryHealthScore}
                  </p>
                  <p className="text-[10px] font-semibold text-[#8C6D5E]">Inventory Score</p>
                </div>
              </div>

              <p className="text-[11px] font-medium text-[#5A3E31] tabular-nums">
                {lowStockProducts.length} low-stock • {outOfStockCount} out of stock
              </p>
            </div>

            {/* Order Status Summary Donut */}
            <div className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#3B2117]">Order Status Summary</h3>
                <Link
                  href="/admin/orders"
                  className="text-[11px] font-semibold text-[#7A5B4C] hover:text-[#5A2E1B]"
                >
                  All →
                </Link>
              </div>

              <div className="my-2 flex items-center justify-center gap-3">
                <svg width="102" height="102" viewBox="0 0 120 120" className="shrink-0">
                  {(() => {
                    const radius = 42;
                    const circumference = 2 * Math.PI * radius;
                    let offset = 0;
                    return statusBreakdown.map((seg) => {
                      const segLength = (seg.pct / 100) * circumference;
                      const circle = (
                        <circle
                          key={seg.label}
                          cx="60"
                          cy="60"
                          r={radius}
                          fill="transparent"
                          stroke={seg.color}
                          strokeWidth="18"
                          strokeDasharray={`${segLength} ${circumference}`}
                          strokeDashoffset={-offset}
                          transform="rotate(-90 60 60)"
                        />
                      );
                      offset += segLength;
                      return circle;
                    });
                  })()}
                  <circle cx="60" cy="60" r="30" fill="#FFFFFF" />
                </svg>

                <ul className="space-y-1.5 text-[11px] w-full">
                  {statusBreakdown.map((seg) => (
                    <li key={seg.label} className="flex items-center justify-between gap-2">
                      <span className="flex items-center gap-1.5 text-[#5A3E31]">
                        <span
                          className="h-2 w-2 rounded-full shrink-0"
                          style={{ backgroundColor: seg.color }}
                        />
                        {seg.label}
                      </span>
                      <span className="font-semibold text-[#3B2117] tabular-nums">
                        {seg.pct}%
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Today's Store Pulse Bar Card */}
            <div className="rounded-2xl border border-[#EAE0D5] bg-white p-4 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)] flex flex-col justify-between">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold text-[#3B2117]">Today&apos;s Store Activity</h3>
                <MessageSquare className="h-3.5 w-3.5 text-[#B48A4E]" />
              </div>

              <div className="my-3 space-y-2">
                <p className="text-[11px] text-[#7A5B4C]">
                  {pendingReviews.length} pending reviews • {products.filter((p) => p.status === 'Published').length} published items
                </p>
                <div className="flex items-center gap-[3px]">
                  {Array.from({ length: 24 }, (_, idx) => (
                    <span
                      key={idx}
                      className={`h-7 flex-1 rounded-sm ${
                        idx < 14 ? 'bg-[#D8B878]' : 'bg-[#EFE4D7]'
                      }`}
                    />
                  ))}
                </div>
              </div>

              <Link
                href="/admin/reports"
                className="w-full rounded-xl border border-[#E4D5C7] bg-[#FAF7F3] py-1.5 text-center text-[11px] font-semibold text-[#5A2E1B] hover:bg-[#F1DFD0] transition"
              >
                Open Reports & Analytics
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Row: Recent Orders + Best Selling Products + Low Stock Alerts */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4">
        {/* Recent Orders Table */}
        <div className="lg:col-span-6 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sans text-base font-bold text-[#3B2117]">Recent Orders</h2>
            <Link
              href="/admin/orders"
              className="text-xs font-semibold text-[#7A5B4C] hover:text-[#5A2E1B]"
            >
              View All →
            </Link>
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#EFE5DA] text-[#7A5B4C]">
                  <th className="pb-2.5 pr-3 font-semibold">Order ID</th>
                  <th className="pb-2.5 pr-3 font-semibold">Customer</th>
                  <th className="pb-2.5 pr-3 font-semibold">Total</th>
                  <th className="pb-2.5 pr-3 font-semibold">Status</th>
                  <th className="pb-2.5 font-semibold text-right">Action</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#F5ECE2]">
                {orders.slice(0, 5).map((order) => (
                  <tr key={order.id} className="hover:bg-[#FAF6F0]/60 transition">
                    <td className="py-3 pr-3 font-semibold text-[#3B2117] tabular-nums">
                      {order.id}
                    </td>
                    <td className="py-3 pr-3">
                      <p className="font-medium text-[#3B2117]">{order.customerName}</p>
                      <p className="text-[10px] text-[#8C6D5E] tabular-nums">{order.date}</p>
                    </td>
                    <td className="py-3 pr-3 font-semibold text-[#3B2117] tabular-nums">
                      {formatAdminPkr(order.total)}
                    </td>
                    <td className="py-3 pr-3">
                      <AdminStatusBadge status={order.status} />
                    </td>
                    <td className="py-3 text-right">
                      <button
                        type="button"
                        onClick={() => setSelectedOrder(order)}
                        className="rounded-lg border border-[#E4D5C7] bg-white px-3 py-1 text-[11px] font-semibold text-[#3B2117] hover:border-[#5A2E1B] hover:bg-[#FAF4ED] transition cursor-pointer"
                      >
                        View
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Best Selling Products */}
        <div className="lg:col-span-3 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sans text-base font-bold text-[#3B2117]">Best Selling</h2>
            <Link
              href="/admin/products"
              className="text-xs font-semibold text-[#7A5B4C] hover:text-[#5A2E1B]"
            >
              View All →
            </Link>
          </div>
          <div className="space-y-3">
            {bestSellingProducts.map((product, idx) => (
              <Link
                key={product.id}
                href={`/admin/products/${product.id}/edit`}
                className="flex items-center gap-3 rounded-xl border border-[#F3EAE0] bg-[#FAF7F3]/75 p-2.5 hover:border-[#D8B878] transition"
              >
                <img
                  src={product.images[0]}
                  alt={product.name}
                  referrerPolicy="no-referrer"
                  className="h-11 w-11 rounded-lg object-cover border border-[#EAE0D5]"
                />
                <div className="min-w-0 flex-1">
                  <p className="truncate text-xs font-semibold text-[#3B2117]">{product.name}</p>
                  <div className="mt-0.5 flex items-center gap-1.5 text-[11px] text-[#7A5B4C] tabular-nums">
                    <span className="inline-flex items-center gap-0.5 text-[#3B2117] font-semibold">
                      <Star className="h-3 w-3 fill-[#E2A83B] text-[#E2A83B]" />
                      {(4.9 - idx * 0.1).toFixed(1)}
                    </span>
                    <span>({product.soldCount.toLocaleString('en-PK')} sold)</span>
                  </div>
                </div>
                <span className="text-xs font-bold text-[#5A2E1B] tabular-nums">
                  {formatAdminPkr(product.salePrice ?? product.price)}
                </span>
              </Link>
            ))}
          </div>
        </div>

        {/* Low Stock Alerts */}
        <div className="lg:col-span-3 rounded-2xl border border-[#EAE0D5] bg-white p-5 shadow-[0_6px_18px_-12px_rgba(59,33,23,0.14)]">
          <div className="flex items-center justify-between mb-4">
            <h2 className="font-sans text-base font-bold text-[#3B2117]">Low Stock Alerts</h2>
            <Link
              href="/admin/inventory"
              className="text-xs font-semibold text-[#7A5B4C] hover:text-[#5A2E1B]"
            >
              Restock →
            </Link>
          </div>
          <div className="space-y-3">
            {lowStockProducts.slice(0, 4).map((item) => (
              <Link
                key={item.id}
                href="/admin/inventory"
                className="flex items-center justify-between gap-3 rounded-xl border border-[#F3EAE0] bg-[#FAF7F3]/75 p-2.5 hover:border-[#D8B878] transition"
              >
                <div className="flex items-center gap-2.5 min-w-0">
                  <img
                    src={item.images[0]}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-10 w-10 rounded-lg object-cover border border-[#EAE0D5]"
                  />
                  <div className="min-w-0">
                    <p className="truncate text-xs font-semibold text-[#3B2117]">{item.name}</p>
                    <p className="text-[10px] text-[#8C6D5E] tabular-nums">{item.sku}</p>
                  </div>
                </div>
                <span className="shrink-0 rounded-full bg-[#FDE9E7] px-2 py-0.5 text-[10px] font-bold text-[#A83227] tabular-nums">
                  {item.stock === 0 ? 'Out' : `${item.stock} left`}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </div>

      <OrderInvoiceModal
        order={liveOrder}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={updateOrderStatus}
      />
    </div>
  );
}
