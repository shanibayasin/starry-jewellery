'use client';

import { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams } from 'next/navigation';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import {
  Check,
  ChevronDown,
  Heart,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Star,
  Truck,
} from 'lucide-react';
import { IMAGES, PAKISTAN_CITIES, formatPkr, getDiscountPercent } from '@/data/catalog';
import { useStore } from '@/context/StoreContext';
import { useStorefrontCms } from '@/context/StorefrontCmsContext';
import { ProductCard } from '@/components/product/ProductCard';
import { LuxuryImage } from '@/components/ui/LuxuryImage';
import type { Product, ReviewItem } from '@/types/store';

const reviewFormSchema = z.object({
  customerName: z.string().trim().min(2, 'Please enter your name').max(80),
  city: z.string().trim().min(2, 'Select your city'),
  rating: z.coerce.number().int().min(1).max(5),
  comment: z.string().trim().min(5, 'Share at least a few words about this piece').max(1000),
});

type ReviewFormValues = z.infer<typeof reviewFormSchema>;

const COLOR_SWATCHES = [
  { name: 'Champagne Gold', hex: '#D8B878' },
  { name: 'Warm Rose Gold', hex: '#B9876E' },
  { name: 'Espresso Mocha Gold', hex: '#7A5138' },
];

export default function ProductDetailsPage() {
  const params = useParams<{ slug: string }>();
  const slug = params?.slug ?? '';
  const { addToCart, toggleWishlist, isWishlisted, notify, user } = useStore();
  const { hydrated, publishedProducts, approvedReviews } = useStorefrontCms();

  const [product, setProduct] = useState<Product | null>(null);
  const [relatedProducts, setRelatedProducts] = useState<Product[]>([]);
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [loading, setLoading] = useState(true);

  const [selectedImage, setSelectedImage] = useState(0);
  const [selectedColor, setSelectedColor] = useState(COLOR_SWATCHES[0].name);
  const [selectedPurity, setSelectedPurity] = useState('');
  const [selectedSize, setSelectedSize] = useState('');
  const [quantity, setQuantity] = useState(1);

  const [detailsOpen, setDetailsOpen] = useState(true);
  const [shippingOpen, setShippingOpen] = useState(false);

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
    const cmsMatch = publishedProducts.find((p) => p.slug === slug || p.id === slug);

    if (hydrated && cmsMatch) {
      setProduct(cmsMatch);
      setSelectedImage(0);
      setSelectedPurity(cmsMatch.purityOptions[0] ?? 'Champagne Gold Plated');
      setSelectedSize(cmsMatch.sizeOptions[0] ?? 'Standard');
      setQuantity(1);
      setRelatedProducts(
        publishedProducts
          .filter((p) => p.id !== cmsMatch.id && p.category === cmsMatch.category)
          .slice(0, 4)
      );
      setReviews(
        approvedReviews.filter(
          (r) => !r.productId || r.productId === cmsMatch.id
        )
      );
      setLoading(false);
      return;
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
            fetch(`/api/products?category=${encodeURIComponent(loaded.category)}&limit=5`, {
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
  }, [slug, hydrated, publishedProducts, approvedReviews]);

  const gallery = useMemo(() => {
    if (!product) return [];
    const base = product.gallery?.length ? product.gallery : product.images;
    const extras = [IMAGES.jhumkaEarrings, IMAGES.heroBridal, IMAGES.banglesStack, IMAGES.zarzaGiftBox];
    const combined = [...base];
    for (const img of extras) {
      if (combined.length >= 4) break;
      if (!combined.includes(img)) combined.push(img);
    }
    return combined.slice(0, 4);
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

      if (data.review) {
        setReviews((prev) => [data.review!, ...prev]);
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
          This piece may have moved or sold out. Explore our current STARRY collection.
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

        {/* Main Rounded Product Card matching reference UI */}
        <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-3xl p-5 sm:p-8 lg:p-10 shadow-[0_14px_38px_-18px_rgba(59,33,23,0.16)]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            {/* Left: Vertical Thumbnail Rail + Main Image */}
            <div className="lg:col-span-6 flex flex-col-reverse sm:flex-row gap-4 items-start">
              {/* Vertical Thumbnail Strip */}
              <div className="flex sm:flex-col gap-3 w-full sm:w-20 shrink-0 overflow-x-auto sm:overflow-visible">
                {gallery.map((imgUrl, idx) => (
                  <button
                    key={`${imgUrl}-${idx}`}
                    type="button"
                    onClick={() => setSelectedImage(idx)}
                    aria-label={`View thumbnail ${idx + 1}`}
                    className={`w-20 h-20 rounded-xl overflow-hidden border-2 transition-all cursor-pointer bg-[#F7EBDD] shrink-0 ${
                      selectedImage === idx
                        ? 'border-[#5A2E1B] ring-2 ring-[#D8B878]/50'
                        : 'border-[#EAD8C6] opacity-75 hover:opacity-100'
                    }`}
                  >
                    <LuxuryImage src={imgUrl} alt={`${product.name} view ${idx + 1}`} />
                  </button>
                ))}
              </div>

              {/* Large Main Image */}
              <div className="flex-1 w-full aspect-[4/4.2] rounded-2xl overflow-hidden bg-[#F7EBDD] border border-[#EAD8C6]">
                <LuxuryImage
                  src={gallery[selectedImage] ?? product.image}
                  alt={product.name}
                  objectPosition={product.imagePosition ?? 'center center'}
                />
              </div>
            </div>

            {/* Right: Product Info, Swatches, Quantity, Add to Cart & Accordions */}
            <div className="lg:col-span-6 space-y-5">
              <div className="space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs text-[#7A5B4C]">
                  <span className="font-medium">{product.categoryLabel}</span>
                  <span className="tabular-nums">SKU: {product.sku}</span>
                </div>

                <h1 className="font-serif text-3xl sm:text-4xl font-semibold text-[#3B2117] leading-tight">
                  {product.name}
                </h1>

                {/* Star Rating */}
                <div className="flex items-center gap-2">
                  <div className="flex items-center gap-0.5 text-[#D89B2B]">
                    {Array.from({ length: 5 }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-[#E2A83B] text-[#E2A83B]" />
                    ))}
                  </div>
                  <span className="text-xs font-medium text-[#7A5B4C] tabular-nums">
                    {product.rating.toFixed(1)} ({product.reviewCount} reviews)
                  </span>
                </div>

                {/* Price & Discount Badge */}
                <div className="flex flex-wrap items-center gap-3 pt-1">
                  <span className="text-2xl sm:text-3xl font-bold text-[#3B2117] tabular-nums">
                    {formatPkr(product.pricePkr)}
                  </span>
                  {product.oldPricePkr && (
                    <span className="text-base text-[#9B7F71] line-through tabular-nums">
                      {formatPkr(product.oldPricePkr)}
                    </span>
                  )}
                  {discount && (
                    <span className="px-2.5 py-0.5 rounded-full bg-[#D96B52] text-[#FFF8F1] text-xs font-semibold tabular-nums">
                      -{discount}%
                    </span>
                  )}
                </div>

                <p className="text-sm text-[#5A3E31] leading-relaxed pt-1">
                  {product.description}
                </p>
              </div>

              {/* Color Swatches */}
              <div className="pt-3 border-t border-[#EFE3D6] space-y-2.5">
                <div className="flex items-center gap-3">
                  <span className="text-xs font-semibold text-[#3B2117]">Color:</span>
                  <div className="flex items-center gap-2">
                    {COLOR_SWATCHES.map((swatch) => (
                      <button
                        key={swatch.name}
                        type="button"
                        onClick={() => setSelectedColor(swatch.name)}
                        title={swatch.name}
                        aria-label={`Select color ${swatch.name}`}
                        className={`w-6 h-6 rounded-full transition-all cursor-pointer ${
                          selectedColor === swatch.name
                            ? 'ring-2 ring-offset-2 ring-[#5A2E1B]'
                            : 'ring-1 ring-[#D8C1AB] opacity-80 hover:opacity-100'
                        }`}
                        style={{ backgroundColor: swatch.hex }}
                      />
                    ))}
                  </div>
                  <span className="text-xs text-[#7A5B4C]">{selectedColor}</span>
                </div>

                {/* Finish & Size Options */}
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold text-[#3B2117]">Finish</span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.purityOptions.map((opt) => (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => setSelectedPurity(opt)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            selectedPurity === opt
                              ? 'bg-[#5A2E1B] text-[#FFF8F1] border-[#5A2E1B]'
                              : 'bg-[#FAF4ED] text-[#3B2117] border-[#EAD8C6] hover:border-[#5A2E1B]'
                          }`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <span className="block text-xs font-semibold text-[#3B2117]">
                      Size ({product.weightGrams})
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {product.sizeOptions.map((size) => (
                        <button
                          key={size}
                          type="button"
                          onClick={() => setSelectedSize(size)}
                          className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors cursor-pointer ${
                            selectedSize === size
                              ? 'bg-[#5A2E1B] text-[#FFF8F1] border-[#5A2E1B]'
                              : 'bg-[#FAF4ED] text-[#3B2117] border-[#EAD8C6] hover:border-[#5A2E1B]'
                          }`}
                        >
                          {size}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>

              {/* Quantity Stepper */}
              <div className="flex items-center gap-4 pt-1">
                <span className="text-xs font-semibold text-[#3B2117]">Quantity:</span>
                <div className="inline-flex items-center border border-[#EAD8C6] rounded-full h-10 bg-[#FAF4ED] px-1">
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                    aria-label="Decrease quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#3B2117] hover:bg-[#F1DFD0] cursor-pointer"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-9 text-center text-sm font-semibold text-[#3B2117] tabular-nums">
                    {quantity}
                  </span>
                  <button
                    type="button"
                    onClick={() => setQuantity((q) => q + 1)}
                    aria-label="Increase quantity"
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#3B2117] hover:bg-[#F1DFD0] cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
                <span className="text-xs text-[#7A5B4C] tabular-nums">
                  {product.inStock ? `${product.stock} available` : 'Made to Order'}
                </span>
              </div>

              {/* Add to Cart + Heart Wishlist */}
              <div className="flex items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    addToCart(product, {
                      purity: `${selectedPurity} · ${selectedColor}`,
                      size: selectedSize,
                      quantity,
                    })
                  }
                  className="flex-1 h-12 px-6 inline-flex items-center justify-center gap-2 text-sm font-semibold bg-[#5A2E1B] text-[#FFF8F1] hover:bg-[#3B2117] rounded-xl transition-colors cursor-pointer shadow-sm"
                >
                  <ShoppingBag className="w-4 h-4 text-[#D8B878]" />
                  <span>Add to Cart</span>
                </button>

                <button
                  type="button"
                  onClick={() => toggleWishlist(product.id, product.name)}
                  aria-label="Save to wishlist"
                  className={`w-12 h-12 rounded-xl border flex items-center justify-center transition-colors cursor-pointer ${
                    wishlisted
                      ? 'bg-[#5A2E1B] text-[#D8B878] border-[#5A2E1B]'
                      : 'bg-[#FFFDF9] text-[#5A2E1B] border-[#EAD8C6] hover:border-[#5A2E1B]'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${wishlisted ? 'fill-current' : ''}`} />
                </button>
              </div>

              {/* Collapsible Product Details & Shipping & Returns Accordions */}
              <div className="pt-3 border-t border-[#EFE3D6] divide-y divide-[#EFE3D6]">
                <div className="py-3">
                  <button
                    type="button"
                    onClick={() => setDetailsOpen((v) => !v)}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-[#3B2117] cursor-pointer"
                  >
                    <span>Product Details</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7A5B4C] transition-transform ${
                        detailsOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {detailsOpen && (
                    <ul className="mt-3 space-y-2 text-xs sm:text-sm text-[#5A3E31]">
                      {product.craftsmanshipNotes.map((note, idx) => (
                        <li key={idx} className="flex items-start gap-2">
                          <Check className="w-4 h-4 text-[#8A5A36] shrink-0 mt-0.5" />
                          <span>{note}</span>
                        </li>
                      ))}
                      <li className="flex items-start gap-2">
                        <ShieldCheck className="w-4 h-4 text-[#8A5A36] shrink-0 mt-0.5" />
                        <span>Material: {product.material} · Sealed against humidity</span>
                      </li>
                    </ul>
                  )}
                </div>

                <div className="py-3">
                  <button
                    type="button"
                    onClick={() => setShippingOpen((v) => !v)}
                    className="flex w-full items-center justify-between text-left text-sm font-semibold text-[#3B2117] cursor-pointer"
                  >
                    <span>Shipping &amp; Returns</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[#7A5B4C] transition-transform ${
                        shippingOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>
                  {shippingOpen && (
                    <div className="mt-3 space-y-2 text-xs sm:text-sm text-[#5A3E31]">
                      <p className="flex items-start gap-2">
                        <Truck className="w-4 h-4 text-[#8A5A36] shrink-0 mt-0.5" />
                        <span>
                          Free nationwide delivery across Pakistan on orders above Rs. 3,000
                          (2–4 working days via insured courier).
                        </span>
                      </p>
                      <p className="text-xs text-[#7A5B4C]">
                        7-day hassle-free exchange on unused items in original ribboned gift boxes.
                      </p>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Verified Client Reviews & Submission */}
        <section className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3B2117]">
              Customer Reviews ({reviews.length})
            </h2>
            {reviews.length === 0 ? (
              <div className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl p-6 text-sm text-[#7A5B4C]">
                No written reviews for this piece yet. Be the first patron to share your impression.
              </div>
            ) : (
              <div className="space-y-4">
                {reviews.map((rev) => (
                  <article
                    key={rev.id}
                    className="bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl p-5 space-y-2"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-0.5">
                        {Array.from({ length: rev.rating }).map((_, i) => (
                          <Star key={i} className="w-3.5 h-3.5 fill-[#E2A83B] text-[#E2A83B]" />
                        ))}
                      </div>
                      <span className="text-xs text-[#8C6D5D]">{rev.date}</span>
                    </div>
                    <p className="text-sm text-[#3B2117] leading-relaxed">&ldquo;{rev.quote}&rdquo;</p>
                    <p className="text-xs font-semibold text-[#7A5B4C]">
                      {rev.customerName} · {rev.city}
                    </p>
                  </article>
                ))}
              </div>
            )}
          </div>

          <div className="lg:col-span-5 bg-[#FFFDF9] border border-[#EAD8C6] rounded-2xl p-6 space-y-4 h-fit">
            <h3 className="font-serif text-2xl font-semibold text-[#3B2117]">Write a Review</h3>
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
        </section>

        {/* Complementary Pieces */}
        {relatedProducts.length > 0 && (
          <section className="mt-14 pt-10 border-t border-[#EAD8C6]">
            <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-[#3B2117] mb-7">
              Complementary Pieces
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
