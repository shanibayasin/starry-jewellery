'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Heart,
  Minus,
  Plus,
  ShoppingBag,
  Star,
} from 'lucide-react';
import { PAKISTAN_CITIES, formatPkr, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { ProductCard } from '@/components/product/ProductCard';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import { getCloudinaryImageUrl } from '@/lib/cloudinaryImage';
import type { Product, ReviewItem } from '@/types/store';

const reviewFormSchema = z.object({
  customerName: z.string().trim().min(2, 'Please enter your name').max(80),
  city: z.string().trim().min(2, 'Select your city'),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(5, 'Share at least a few words about this piece').max(1000),
});

type ReviewFormValues = z.infer<typeof reviewFormSchema>;

export default function ProductDetailsClient({
  slug,
  initialProduct,
}: {
  slug: string;
  initialProduct: Product;
}) {
  const router = useRouter();
  const { addToCart, toggleWishlist, isWishlisted, notify, user } = useStore();
  const { hydrated, publishedProducts } = useStorefrontCms();

  const [product, setProduct] = useState<Product | null>(initialProduct);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(false);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(initialProduct.colors?.[0] ?? '');
  const [selectedPurity, setSelectedPurity] = useState(
    initialProduct.purityOptions[0] ?? 'Champagne Gold Plated'
  );
  const [selectedSize, setSelectedSize] = useState(initialProduct.sizeOptions[0] ?? 'Standard');
  const [quantity, setQuantity] = useState(1);

  const [detailsOpen, setDetailsOpen] = useState(false);
  const [shippingOpen, setShippingOpen] = useState(false);
  const [reviewFormOpen, setReviewFormOpen] = useState(false);

  const [reviewError, setReviewError] = useState('');
  const [reviewSuccess, setReviewSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ReviewFormValues>({
    resolver: zodResolver(reviewFormSchema) as never,
    defaultValues: {
      customerName: user?.name || '',
      city: 'Lahore',
      rating: 5,
      comment: '',
    },
  });

  useEffect(() => {
    let active = true;
    setReviews([]);
    const cmsMatch = publishedProducts.find((p) => p.slug === slug || p.id === slug);
    const loadedProduct = cmsMatch ?? initialProduct;

    if (loadedProduct) {
      setProduct(loadedProduct);
      setSelectedImage(0);
      setSelectedColor(loadedProduct.colors?.[0] ?? '');
      setSelectedPurity(loadedProduct.purityOptions[0] ?? 'Champagne Gold Plated');
      setSelectedSize(loadedProduct.sizeOptions[0] ?? 'Standard');
      setQuantity(1);
      if (loadedProduct.collection === 'bridal-atelier') {
        void fetch(
          `/api/products?scope=bridal&category=${encodeURIComponent(loadedProduct.category)}&limit=5`,
          { cache: 'no-store' }
        )
          .then(async (response) => {
            if (!response.ok) throw new Error('Could not load related Bridal products.');
            const data = (await response.json()) as { products?: Product[] };
            if (active) {
              setRelatedProducts(
                (data.products ?? []).filter((item) => item.id !== loadedProduct.id).slice(0, 4)
              );
            }
          })
          .catch((error: unknown) => {
            console.error('Failed to load related Bridal products.', error);
          });
      } else {
        setRelatedProducts(
          publishedProducts
            .filter((p) => p.id !== loadedProduct.id && p.category === loadedProduct.category)
            .slice(0, 4)
        );
      }
      setReviews([]);
      void fetch(`/api/reviews?productId=${encodeURIComponent(loadedProduct.id)}`, {
        cache: 'no-store',
      })
        .then(async (response) => {
          if (!response.ok) throw new Error('Could not load approved product reviews.');
          const data = (await response.json()) as { reviews?: ReviewItem[] };
          if (active) setReviews(data.reviews ?? []);
        })
        .catch((error: unknown) => {
          console.error('Failed to load approved product reviews.', error);
        });
      setLoading(false);
      return () => {
        active = false;
      };
    }

    setLoading(true);

    fetch(`/api/products/${encodeURIComponent(slug)}`, { cache: 'no-store' })
      .then((res) => (res.ok ? res.json() : { product: null }))
      .then(async (data: { product?: Product | null }) => {
        if (!active) return;
        const loaded = data.product ?? null;
        setProduct(loaded);
        if (loaded) {
          setSelectedImage(0);
          setSelectedPurity(loaded.purityOptions[0] ?? 'Champagne Gold Plated');
          setSelectedSize(loaded.sizeOptions[0] ?? 'Standard');
          setQuantity(1);

          const [relRes, revRes] = await Promise.all([
            fetch(`/api/products?scope=${loaded.collection === 'bridal-atelier' ? 'bridal' : 'general'}&category=${encodeURIComponent(loaded.category)}&limit=5`, {
              cache: 'no-store',
            }),
            fetch(`/api/reviews?productId=${encodeURIComponent(loaded.id)}`, {
              cache: 'no-store',
            }),
          ]);

          if (relRes.ok) {
            const relData = (await relRes.json()) as { products?: Product[] };
            setRelatedProducts(
              (relData.products ?? []).filter((p) => p.id !== loaded.id).slice(0, 4)
            );
          }

          if (revRes.ok) {
            const revData = (await revRes.json()) as { reviews?: ReviewItem[] };
            setReviews(
              (revData.reviews ?? []).filter(
                (r) => !r.productId || r.productId === loaded.id
              )
            );
          }
        }
      })
      .catch(() => {
        if (active) setProduct(null);
      })
      .finally(() => {
        if (active) setLoading(false);
      });

    return () => {
      active = false;
    };
  }, [slug, hydrated, publishedProducts, initialProduct]);

  const gallery = useMemo(() => {
    if (!product) return [];
    const base = product.gallery?.length ? product.gallery : product.images;
    return base
      .slice(0, 8)
      .map((image) => getCloudinaryImageUrl(image, 'w_1200,f_auto,q_auto'));
  }, [product]);

  const onSubmitReview = async (values: ReviewFormValues) => {
    if (!product) return;
    setReviewError('');
    setReviewSuccess(false);

    try {
      const res = await fetch('/api/reviews', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          productId: product.id,
          ...values,
        }),
      });
      const data = (await res.json()) as { review?: ReviewItem; error?: string };
      if (!res.ok) {
        setReviewError(data.error || 'Could not submit review right now.');
        return;
      }

      setReviewSuccess(true);
      reset({ customerName: user?.name || '', city: 'Lahore', rating: 5, comment: '' });
      notify('Thank you for sharing your review.');
    } catch {
      setReviewError('Network error while submitting your review.');
    }
  };

  if (loading) {
    return (
      <div className="bg-[#FFF8F1] min-h-screen py-14">
        <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-6 aspect-square bg-[#F1DFD0] animate-pulse rounded-2xl" />
          <div className="lg:col-span-6 h-[520px] bg-[#FFFDF9] border border-[#EAD8C6] animate-pulse rounded-2xl" />
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="bg-[#FFF8F1] min-h-screen py-20 px-4 text-center space-y-5">
        <h1 className="font-serif text-4xl font-semibold text-[#3B2117]">Piece Not Found</h1>
        <p className="text-sm text-[#7A5B4C]">
          This piece may have moved or sold out. Explore our current starry collection.
        </p>
        <Link
          href="/shop"
          className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#5A2E1B] text-[#FFF8F1] text-sm font-semibold hover:bg-[#3B2117] transition-colors"
        >
          Return to Shop
        </Link>
      </div>
    );
  }

  const wishlisted = isWishlisted(product.id) || isWishlisted(product.slug);
  const discount = getDiscountPercent(product.pricePkr, product.oldPricePkr);
  const hasDistinctFinishOptions = product.purityOptions.some(
    (option) => !product.colors?.includes(option)
  );
  const selectedVariant =
    [
      ...(hasDistinctFinishOptions && selectedPurity ? [selectedPurity] : []),
      ...(selectedColor
        ? [selectedColor]
        : !hasDistinctFinishOptions && selectedPurity
          ? [selectedPurity]
          : []),
    ].join(' · ') || selectedPurity;

  return (
    <div className="bg-[#FFF8F1] min-h-screen">
      <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-8 lg:py-10">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="text-xs text-[#7A5B4C] flex flex-wrap items-center gap-2 mb-6">
          <Link href="/" className="hover:text-[#3B2117]">
            Home
          </Link>
          <span>/</span>
          <Link href={`/category/${product.category}`} className="hover:text-[#3B2117]">
            {product.categoryLabel}
          </Link>
          <span>/</span>
          <span className="text-[#3B2117] font-semibold">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 items-start gap-8 sm:grid-cols-2 sm:gap-6 lg:gap-12">
          <div className="min-w-0">
            <div className="aspect-[4/4.5] overflow-hidden bg-[#F5F1EB]">
              <LuxuryImage
                src={gallery[selectedImage] ?? product.image}
                alt={product.name}
                objectPosition={product.imagePosition ?? 'center center'}
                loading="eager"
              />
            </div>
            {gallery.length > 1 && (
              <div className="mt-3 flex gap-3 overflow-x-auto pb-2">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View thumbnail ${idx + 1}`}
                    aria-pressed={selectedImage === idx}
                    className={`h-[76px] w-[76px] shrink-0 overflow-hidden rounded-xl border-2 bg-[#F7EBDD] transition ${
                      selectedImage === idx
                        ? 'border-[#5A2E1B]'
                        : 'border-transparent opacity-80 hover:opacity-100'
                    }`}
                  >
                    <LuxuryImage
                      src={imgUrl}
                      alt={`${product.name} view ${idx + 1}`}
                      loading="eager"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          <div className="space-y-5 lg:sticky lg:top-8">
            <div className="space-y-3">
              <p className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#947346]">
                {product.categoryLabel}
              </p>
              <h1 className="text-2xl font-medium leading-snug text-[#29241F] sm:text-3xl">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                <span className="text-xl font-semibold text-[#29241F]">
                  {formatPkr(product.pricePkr)}
                </span>
                {product.oldPricePkr && (
                  <span className="text-sm text-[#8B8178] line-through">
                    {formatPkr(product.oldPricePkr)}
                  </span>
                )}
                {discount && discount > 0 && (
                  <span className="rounded-full bg-[#F3E9D7] px-2.5 py-1 text-[10px] font-semibold text-[#7B5B2C]">
                    -{discount}%
                  </span>
                )}
              </div>
              <a
                href="#customer-reviews"
                className="inline-flex items-center gap-2 text-xs text-[#655A4E] hover:underline"
              >
                <span className="flex items-center gap-0.5 text-[#C28A32]" aria-label={`${product.rating} out of 5 stars`}>
                  {Array.from({ length: 5 }).map((_, idx) => (
                    <Star
                      key={idx}
                      className={`h-3.5 w-3.5 ${
                        idx < Math.round(product.rating)
                          ? 'fill-current'
                          : 'fill-transparent'
                      }`}
                    />
                  ))}
                </span>
                <span>{product.rating.toFixed(1)} · {reviews.length || product.reviewCount} reviews</span>
              </a>
              {product.shortDescription && (
                <p className="text-xs leading-5 text-[#756A5F]">{product.shortDescription}</p>
              )}
              <p className="flex items-center gap-2 text-xs text-[#50473E]">
                <span
                  className={`h-2.5 w-2.5 rounded-full ${
                    product.inStock ? 'bg-[#D94B45]' : 'bg-[#9B9187]'
                  }`}
                />
                {product.inStock
                  ? product.stock <= 5
                    ? 'Low stock'
                    : 'In stock'
                  : 'Made to order'}
              </p>
            </div>

            {product.colors && product.colors.length > 0 && (
              <fieldset className="border-t border-[#E8DED2] pt-4">
                <legend className="mb-2 text-xs font-medium text-[#5A5047]">
                  Color{product.colors.length > 1 ? 's' : ''}
                </legend>
                <div className="flex flex-wrap gap-2">
                  {product.colors.map((color) => (
                    <button
                      key={color}
                      type="button"
                      onClick={() => setSelectedColor(color)}
                      aria-pressed={selectedColor === color}
                      className={`rounded-md border px-3 py-2 text-xs transition ${
                        selectedColor === color
                          ? 'border-[#9A7138] bg-[#FBF6EC] text-[#765323]'
                          : 'border-[#E5DDD4] text-[#6D6258] hover:border-[#B9955A]'
                      }`}
                    >
                      {selectedColor === color ? '✓ ' : ''}{color}
                    </button>
                  ))}
                </div>
              </fieldset>
            )}

            {(hasDistinctFinishOptions || product.sizeOptions.length > 0) && (
              <div className="space-y-4 border-t border-[#E8DED2] pt-4">
                {hasDistinctFinishOptions && (
                  <fieldset>
                    <legend className="mb-2 text-xs font-medium text-[#5A5047]">Finish</legend>
                    <div className="flex flex-wrap gap-2">
                      {product.purityOptions.map((option) => (
                        <button
                          key={option}
                          type="button"
                          onClick={() => setSelectedPurity(option)}
                          aria-pressed={selectedPurity === option}
                          className={`rounded-md border px-3 py-2 text-xs transition ${
                            selectedPurity === option
                              ? 'border-[#9A7138] bg-[#FBF6EC] text-[#765323]'
                              : 'border-[#E5DDD4] text-[#6D6258] hover:border-[#B9955A]'
                          }`}
                        >
                          {selectedPurity === option ? '✓ ' : ''}{option}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}
                {product.sizeOptions.length > 0 && (
                  <fieldset>
                    <legend className="mb-2 text-xs font-medium text-[#5A5047]">
                      Size{product.weightGrams ? ` · ${product.weightGrams}` : ''}
                    </legend>
                    <div className="flex flex-wrap gap-2">
                      {product.sizeOptions.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          aria-pressed={selectedSize === size}
                          className={`rounded-md border px-3 py-2 text-xs transition ${
                            selectedSize === size
                              ? 'border-[#9A7138] bg-[#FBF6EC] text-[#765323]'
                              : 'border-[#E5DDD4] text-[#6D6258] hover:border-[#B9955A]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </fieldset>
                )}
              </div>
            )}

            <div className="flex items-center justify-between rounded-lg border border-[#E8DED2] px-3 py-2">
              <span className="text-xs font-medium text-[#51483F]">Quantity</span>
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setQuantity((current) => Math.max(1, current - 1))}
                  aria-label="Decrease quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[#3B2117] hover:bg-[#F4EADB]"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-5 text-center text-sm tabular-nums">{quantity}</span>
                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) =>
                      product.inStock && product.stock > 0
                        ? Math.min(product.stock, current + 1)
                        : current + 1
                    )
                  }
                  aria-label="Increase quantity"
                  className="flex h-8 w-8 items-center justify-center rounded-md text-[#3B2117] hover:bg-[#F4EADB]"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>

            <div className="space-y-2">
              <button
                type="button"
                onClick={() =>
                  addToCart(product, {
                    purity: selectedVariant,
                    size: selectedSize,
                    quantity,
                  })
                }
                className="flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2D2823] px-5 text-sm font-semibold text-white transition hover:bg-[#4A392B]"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Shopping Bag
              </button>
              <button
                type="button"
                onClick={() => {
                  addToCart(product, {
                    purity: selectedVariant,
                    size: selectedSize,
                    quantity,
                    openDrawer: false,
                  });
                  router.push('/checkout');
                }}
                className="h-11 w-full rounded-lg border border-[#E0D6CA] bg-white text-sm font-medium text-[#332B23] transition hover:bg-[#FBF7F1]"
              >
                Buy it now
              </button>
              <button
                type="button"
                onClick={() => toggleWishlist(product.id, product.name)}
                aria-pressed={wishlisted}
                className="flex h-10 w-full items-center justify-center gap-2 text-xs font-medium text-[#5C4E41] hover:text-[#5A2E1B]"
              >
                <Heart className={`h-4 w-4 ${wishlisted ? 'fill-current text-[#9D443A]' : ''}`} />
                {wishlisted ? 'Saved to wishlist' : 'Add to wishlist'}
              </button>
            </div>

            <div className="rounded-lg border border-[#E8DED2] bg-[#FBF8F3] p-3">
              <p className="text-xs font-semibold text-[#3C342C]">Delivery across Pakistan</p>
              <p className="mt-1 text-[11px] leading-5 text-[#756A5F]">
                Delivery options and estimated arrival are confirmed at checkout.
              </p>
              <div className="mt-3 border-t border-[#E8DED2] pt-3">
                <p className="text-xs font-semibold text-[#3C342C]">Payment options</p>
                <div className="mt-2 flex flex-wrap gap-2 text-[10px] text-[#5E554B]">
                  <span className="rounded border border-[#DED5C9] bg-white px-2 py-1">Cash on delivery</span>
                  <span className="rounded border border-[#DED5C9] bg-white px-2 py-1">Card</span>
                  <span className="rounded border border-[#DED5C9] bg-white px-2 py-1">Bank transfer</span>
                </div>
              </div>
            </div>

            <div className="divide-y divide-[#E8DED2] border-y border-[#E8DED2]">
              <div className="py-3">
                <button
                  type="button"
                  onClick={() => setShippingOpen((open) => !open)}
                  className="flex w-full items-center justify-between text-left text-xs font-semibold text-[#423A32]"
                >
                  Delivery &amp; exchanges
                  <Plus className={`h-4 w-4 transition-transform ${shippingOpen ? 'rotate-45' : ''}`} />
                </button>
                {shippingOpen && (
                  <p className="mt-2 text-xs leading-5 text-[#756A5F]">
                    {product.description}
                  </p>
                )}
              </div>
              <div className="py-3">
                <button
                  type="button"
                  onClick={() => setDetailsOpen((open) => !open)}
                  className="flex w-full items-center justify-between text-left text-xs font-semibold text-[#423A32]"
                >
                  Product details &amp; care
                  <Plus className={`h-4 w-4 transition-transform ${detailsOpen ? 'rotate-45' : ''}`} />
                </button>
                {detailsOpen && (
                  <div className="mt-2 space-y-2 text-xs leading-5 text-[#756A5F]">
                    <p>{product.description}</p>
                    {product.craftsmanshipNotes.length > 0 && (
                      <ul className="list-inside list-disc space-y-1">
                        {product.craftsmanshipNotes.map((note, index) => (
                          <li key={`${note}-${index}`}>{note}</li>
                        ))}
                      </ul>
                    )}
                    <p>Material: {product.material}</p>
                    {product.sku && <p>SKU: {product.sku}</p>}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>

        <section
          id="customer-reviews"
          className="mt-14 border-t border-[#E8DED2] pt-8"
        >
          <div className="mb-6 flex flex-wrap items-center justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#947346]">
                Customer stories
              </p>
              <h2 className="mt-1 text-xl font-semibold text-[#29241F]">
                Customer reviews
              </h2>
              <p className="mt-1 text-xs text-[#756A5F]">
                {reviews.length || product.reviewCount} review{(reviews.length || product.reviewCount) === 1 ? '' : 's'} for {product.name}
              </p>
            </div>
            <button
              type="button"
              aria-expanded={reviewFormOpen}
              onClick={() => setReviewFormOpen((open) => !open)}
              className="rounded-lg border border-[#DED5C9] bg-[#FBF8F3] px-4 py-2.5 text-xs font-semibold text-[#514235] transition hover:bg-[#F4EADB]"
            >
              {reviewFormOpen ? 'Close review form' : 'Write a review'}
            </button>
          </div>

          <div className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-7">
              <div className="flex items-center gap-5 rounded-xl border border-[#E8DED2] bg-white p-5">
                <div className="text-center">
                  <p className="text-3xl font-semibold text-[#302920]">
                    {product.rating.toFixed(1)}
                  </p>
                  <div className="mt-1 flex justify-center text-[#C28A32]">
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        className={`h-3.5 w-3.5 ${
                          index < Math.round(product.rating) ? 'fill-current' : ''
                        }`}
                      />
                    ))}
                  </div>
                  <p className="mt-1 text-[10px] text-[#756A5F]">Product rating</p>
                </div>
                <div className="h-14 w-px bg-[#E8DED2]" />
                <p className="text-xs leading-5 text-[#756A5F]">
                  Ratings and reviews are shown for this product.
                </p>
              </div>
            {reviews.length === 0 ? (
              <div className="rounded-xl border border-[#E8DED2] bg-white p-5 text-xs leading-5 text-[#756A5F]">
                No approved written reviews for this piece yet.
              </div>
            ) : (
              <div className="grid gap-3 md:grid-cols-2">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="rounded-xl border border-[#E8DED2] bg-white p-4"
                  >
                    <div className="flex items-center justify-between gap-3">
                      <div className="flex items-center gap-0.5 text-[#C28A32]">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="h-3.5 w-3.5 fill-current" />
                        ))}
                      </div>
                      <span className="text-[10px] text-[#8C8175]">{rev.date}</span>
                    </div>
                    <p className="mt-3 text-xs leading-5 text-[#51483F]">&ldquo;{rev.quote}&rdquo;</p>
                    <p className="mt-3 text-[10px] font-semibold text-[#756A5F]">
                      {rev.customerName}{rev.city ? ` · ${rev.city}` : ''}
                    </p>
                  </article>
                ))}
              </div>
            )}
            </div>

          {reviewFormOpen && (
          <div className="h-fit space-y-4 rounded-xl border border-[#E8DED2] bg-white p-5 lg:col-span-5">
            <h3 className="text-base font-semibold text-[#302920]">Write a review</h3>
            {reviewError && (
              <p className="p-3 text-xs bg-red-50 border border-red-200 text-red-800 rounded-xl">
                {reviewError}
              </p>
            )}
            {reviewSuccess && (
              <p className="p-3 text-xs bg-[#F1DFD0] border border-[#D8B878] text-[#3B2117] rounded-xl">
                Your review has been recorded. Thank you!
              </p>
            )}
            <form onSubmit={handleSubmit(onSubmitReview)} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#3B2117]">Your Name</label>
                  <input
                    type="text"
                    {...register('customerName')}
                    placeholder="e.g. Hira Asif"
                    className="w-full h-10 px-3 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  />
                  {errors.customerName && (
                    <p className="text-xs text-red-700">{errors.customerName.message}</p>
                  )}
                </div>
                <div className="space-y-1">
                  <label className="text-xs font-semibold text-[#3B2117]">City</label>
                  <select
                    {...register('city')}
                    className="w-full h-10 px-3 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                  >
                    {PAKISTAN_CITIES.map((c) => (
                      <option key={c} value={c}>
                        {c}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3B2117]">Rating</label>
                <select
                  {...register('rating')}
                  className="w-full h-10 px-3 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                >
                  <option value={5}>5 Stars — Exceptional</option>
                  <option value={4}>4 Stars — Refined</option>
                  <option value={3}>3 Stars — Good</option>
                  <option value={2}>2 Stars — Fair</option>
                  <option value={1}>1 Star — Needs Improvement</option>
                </select>
              </div>

              <div className="space-y-1">
                <label className="text-xs font-semibold text-[#3B2117]">Review</label>
                <textarea
                  rows={3}
                  {...register('comment')}
                  placeholder="Share details on finish, comfort, and packaging..."
                  className="w-full p-3 text-sm bg-[#FAF4ED] border border-[#EAD8C6] rounded-xl text-[#3B2117] focus:border-[#5A2E1B] focus:outline-none"
                />
                {errors.comment && (
                  <p className="text-xs text-red-700">{errors.comment.message}</p>
                )}
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full h-11 bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] text-xs font-semibold rounded-xl transition-colors cursor-pointer disabled:opacity-50"
              >
                {isSubmitting ? 'Submitting...' : 'Submit Review'}
              </button>
            </form>
          </div>
          )}
          </div>
        </section>

        {relatedProducts.length > 0 && (
          <section className="mt-14 border-t border-[#E8DED2] pt-8">
            <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-[#947346]">
              The finishing touches
            </p>
            <h2 className="mb-6 mt-1 text-2xl font-semibold text-[#29241F]">
              Style it your way
            </h2>
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-5 sm:gap-6">
              {relatedProducts.map((item) => (
                <ProductCard key={item.id} product={item} />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
