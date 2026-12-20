import { cache } from 'react';
import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import ProductDetailsClient from './ProductDetailsClient';
import { getProductByIdOrSlug } from '@/services/productService';
import { listProducts } from '@/services/productService';
import { createPageMetadata } from '@/lib/seo';

type RouteProps = { params: Promise<{ slug: string }> };

const resolveProduct = cache((slug: string) => getProductByIdOrSlug(slug));

export const revalidate = 30;

export async function generateStaticParams() {
  const { products } = await listProducts({ limit: 100 });
  return products.map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }: RouteProps): Promise<Metadata> {
  const { slug } = await params;
  const product = await resolveProduct(slug);
  if (!product || !product.isActive) notFound();

  const price = Math.round(product.pricePkr);
  return createPageMetadata({
    title: `${product.name} | starry Jewellery`,
    description: `${product.shortDescription} Price: Rs. ${price.toLocaleString('en-PK')}.`,
    path: `/product/${encodeURIComponent(product.slug)}`,
    image: product.image,
    productPrice: price,
  });
}

export default async function ProductPage({ params }: RouteProps) {
  const { slug } = await params;
  const product = await resolveProduct(slug);
  if (!product || !product.isActive) {
    notFound();
  }

  return <ProductDetailsClient slug={product.slug} initialProduct={product} />;
}
