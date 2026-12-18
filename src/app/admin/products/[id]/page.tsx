'use client';

import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useAdmin } from '@/context/AdminContext';
import { AdminProductForm } from '@/components/admin/AdminProductForm';

export default function EditAdminProductPage() {
  const params = useParams<{ id: string }>();
  const { products } = useAdmin();
  const product = products.find((p) => p.id === params.id);

  if (!product) {
    return (
      <div className="rounded-2xl border border-[#EAE0D5] bg-white p-8 text-center">
        <h1 className="text-lg font-bold text-[#3B2117]">Product Not Found</h1>
        <p className="mt-1 text-xs text-[#7A5B4C]">
          This product may have been deleted from the catalog.
        </p>
        <Link
          href="/admin/products"
          className="mt-4 inline-block rounded-xl bg-[#5A2E1B] px-4 py-2 text-xs font-semibold text-[#FFF8F1]"
        >
          Back to Products
        </Link>
      </div>
    );
  }

  return <AdminProductForm key={product.id} existingProduct={product} />;
}
