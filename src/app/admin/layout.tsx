import React from 'react';
import type { Metadata } from 'next';
import { AdminProvider } from '@/context/AdminContext';
import { AdminShell } from '@/components/admin/AdminShell';

export const metadata: Metadata = {
  title: 'starry Admin — Jewels & Accessories Dashboard',
  description: 'Store administration portal for starry Jewels & Accessories.',
  robots: {
    index: false,
    follow: false,
  },
};

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <AdminProvider>
      <AdminShell>{children}</AdminShell>
    </AdminProvider>
  );
}
