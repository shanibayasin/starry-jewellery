'use client';

import React from 'react';
import { usePathname } from 'next/navigation';
import { Check } from 'lucide-react';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { CartDrawer } from '@/components/cart/CartDrawer';
import { ScrollRestoration } from '@/components/layout/ScrollRestoration';
import { useStore } from '@/context/StoreContext';

export function Layout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const { toasts } = useStore();
  const isAdminRoute = pathname.startsWith('/admin');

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
      <div className="storefront-shell flex min-h-screen flex-col bg-[#FAF8F4] text-[#292521]">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <CartDrawer />
        {/* Subtle Toast Notifications */}
        {toasts.length > 0 && (
          <div
            aria-live="polite"
            className="fixed bottom-20 right-5 z-50 flex flex-col gap-2 max-w-sm pointer-events-none"
          >
            {toasts.map((toast) => (
              <div
                key={toast.id}
                className="pointer-events-auto flex items-center gap-2.5 px-4 py-3 bg-[#292521] text-[#FAF8F4] text-xs font-medium rounded-xl shadow-lg border border-[#C6A15B]/40"
              >
                <Check className="w-4 h-4 text-[#C6A15B] shrink-0" />
                <span>{toast.text}</span>
              </div>
            ))}
          </div>
        )}
      </div>
    </>
  );
}
