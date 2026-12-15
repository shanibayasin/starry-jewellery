'use client';

import { useCallback, useEffect, useState } from 'react';
import Link from 'next/link';
import { useStore } from '@/context/StoreContext';
import type { OrderRecord } from '@/types/store';

export default function TrackOrderClient() {
  const { user } = useStore();
  const [orders, setOrders] = useState<OrderRecord[]>([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const loadOrders = useCallback(async () => {
    if (!user) return;
    setLoading(true);
    setError(null);
    try {
      const response = await fetch('/api/orders', {
        cache: 'no-store',
        credentials: 'same-origin',
      });
      const data = (await response.json()) as { orders?: OrderRecord[]; error?: string };
      if (!response.ok) throw new Error(data.error || 'Could not load your orders.');
      setOrders(data.orders ?? []);
    } catch (loadError) {
      setError(loadError instanceof Error ? loadError.message : 'Could not load your orders.');
    } finally {
      setLoading(false);
    }
  }, [user]);

  useEffect(() => {
    void loadOrders();
  }, [loadOrders]);

  return (
    <main className="min-h-screen bg-[#FFF8F1]">
      <header className="border-b border-[#EAD8C6] bg-[#FDF3E7] py-12">
        <div className="mx-auto max-w-5xl space-y-3 px-4 sm:px-6">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#9A7138]">Order support</p>
          <h1 className="font-serif text-4xl font-semibold text-[#3B2117]">Track Your Order</h1>
          <p className="max-w-2xl text-sm leading-relaxed text-[#7A5B4C]">
            View order status and details for purchases made with your starry account.
          </p>
        </div>
      </header>
      <section className="mx-auto max-w-5xl space-y-5 px-4 py-10 sm:px-6">
        {!user ? (
          <div className="rounded-xl border border-[#EAD8C6] bg-white p-6">
            <p className="text-sm text-[#7A5B4C]">Sign in to view your orders and their latest status.</p>
            <Link href="/sign-in" className="mt-4 inline-block rounded-full bg-[#5A2E1B] px-5 py-2.5 text-sm font-semibold text-white">
              Sign in
            </Link>
          </div>
        ) : loading ? (
          <p role="status" className="rounded-xl border border-[#EAD8C6] bg-white p-6 text-sm text-[#7A5B4C]">
            Loading your orders…
          </p>
        ) : error ? (
          <div role="alert" className="rounded-xl border border-[#B94A3E]/35 bg-white p-6 text-sm text-[#8C2E24]">
            <p>{error}</p>
            <button type="button" onClick={() => void loadOrders()} className="mt-3 font-semibold underline">
              Try again
            </button>
          </div>
        ) : orders.length === 0 ? (
          <div className="rounded-xl border border-[#EAD8C6] bg-white p-6 text-sm text-[#7A5B4C]">
            No orders are associated with this account yet. <Link href="/shop" className="font-semibold underline">Browse jewellery</Link>.
          </div>
        ) : (
          orders.map((order) => (
            <article key={order.id} className="rounded-xl border border-[#EAD8C6] bg-white p-5">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="font-semibold text-[#3B2117]">Order {order.orderNumber}</h2>
                  <p className="mt-1 text-xs text-[#7A5B4C]">
                    {new Date(order.createdAt).toLocaleDateString('en-PK')} · {order.city}
                  </p>
                </div>
                <span className="rounded-full bg-[#F1DFD0] px-3 py-1 text-xs font-semibold capitalize text-[#5A2E1B]">
                  {order.status}
                </span>
              </div>
              <ul className="mt-4 space-y-2 border-t border-[#EFE5DA] pt-4 text-sm text-[#7A5B4C]">
                {order.items.map((item, index) => (
                  <li key={`${item.productId}-${index}`} className="flex justify-between gap-3">
                    <span>{item.name} × {item.quantity}</span>
                    <span>PKR {(item.price * item.quantity).toLocaleString('en-PK')}</span>
                  </li>
                ))}
              </ul>
              <p className="mt-4 text-right text-sm font-semibold text-[#3B2117]">
                Total: PKR {order.total.toLocaleString('en-PK')}
              </p>
            </article>
          ))
        )}
      </section>
    </main>
  );
}
