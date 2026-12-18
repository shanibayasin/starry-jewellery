'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Check } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { QuickViewModal } from '@/components/product/QuickViewModal';
import { ScrollRestoration } from '@/components/layout/ScrollRestoration';
import { useStore } from '@/context/StoreContext';

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { toasts } = useStore();
  const isAdminRoute = pathname.startsWith('/admin');
  const isFaqRoute = pathname === '/faq';

  if (isAdminRoute) {
    return (
      <>
        <ScrollRestoration />
        {children}
      </>
    );
  }

  return (
    <>
      <ScrollRestoration />
      <div className="min-h-screen flex flex-col bg-[#FFF8F1] text-[#3B2117]">
        {!isFaqRoute && <Header />}
        <main className="flex-1">{children}</main>
        {!isFaqRoute && <Footer />}
        <CartDrawer />
        <QuickViewModal />

        {/* Subtle Toast Notifications */}
        {toasts.length > 0 && (
          <div
            aria-live="polite"
            className="fixed bottom-20 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
          >
            {toasts.map((toast) => (
              <div
                key={toast.id}
                className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 bg-[#462214] text-[#FFF8F1] text-xs font-medium rounded-xl shadow-lg border border-[#D8B878]/40"
              >
                <Check className="w-4 h-4 text-[#D8B878] shrink-0" />
                <span>{toast.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
