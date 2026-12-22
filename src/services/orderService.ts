import mongoose from 'mongoose';
import { PRODUCTS } from '@/data/catalog';
import { connectDB, isMongoConfigured } from '@/lib/db';
import { isStorefrontJewelryProduct } from '@/lib/catalogRules';
import { CouponModel } from '@/models/Coupon';
import { OrderModel, type IOrder } from '@/models/Order';
import { ProductModel } from '@/models/Product';
import { CategoryModel } from '@/models/Category';
import { normalizeStaticProduct } from './productService';
import type { OrderRecord, OrderStatus } from '@/types/store';

export function mapOrderDoc(
  doc: IOrder | (Record<string, unknown> & { _id: unknown })
): OrderRecord {
  const raw = doc as Record<string, unknown> & { _id: unknown };
  const items = Array.isArray(raw.items)
    ? raw.items
    : Array.isArray(raw.products)
      ? raw.products
      : Array.isArray(raw.cartItems)
        ? raw.cartItems
        : [];
  const total = readNumber(raw.total ?? raw.totalAmount) ?? 0;
  const status = normalizeOrderStatus(raw.status);
  const userReference = raw.user ?? raw.customer;
  const userId =
    userReference && typeof userReference === 'object' && '_id' in userReference
      ? String((userReference as Record<string, unknown>)._id)
      : String(userReference ?? '');
  const createdAtValue = raw.createdAt ? new Date(String(raw.createdAt)) : null;
  return {
    id: String(raw._id),
    userId,
    orderNumber: String(raw.orderNumber ?? raw._id),
    customerName: String(raw.customerName ?? raw.name ?? ''),
    email: String(raw.email ?? ''),
    phone: String(raw.phone ?? ''),
    country: String(raw.country || 'Pakistan'),
    city: String(raw.city ?? ''),
    address: String(raw.address ?? ''),
    postalCode: String(raw.postalCode ?? ''),
    paymentMethod: normalizePaymentMethod(raw.paymentMethod),
    couponCode: String(raw.couponCode ?? ''),
    discountAmount: readNumber(raw.discountAmount) ?? 0,
    subtotal: readNumber(raw.subtotal) ?? total,
    shippingCost: readNumber(raw.shippingCost) ?? 0,
    total,
    status,
    items: items.map((value) => {
      const item =
        value && typeof value === 'object'
          ? (value as Record<string, unknown>)
          : {};
      return {
        productId: String(item.product ?? item.productId ?? ''),
        name: String(item.name ?? ''),
        slug: String(item.slug ?? ''),
        image: String(item.image ?? ''),
        price: readNumber(item.price) ?? 0,
        quantity: readNumber(item.quantity) ?? 0,
        selectedPurity: String(item.selectedPurity ?? item.color ?? ''),
        selectedSize: String(item.selectedSize ?? item.size ?? ''),
      };
    }),
    createdAt:
      createdAtValue && Number.isFinite(createdAtValue.getTime())
        ? createdAtValue.toISOString()
        : '',
  };
}

function readNumber(value: unknown): number | undefined {
  const number = typeof value === 'number' ? value : Number(value);
  return Number.isFinite(number) ? number : undefined;
}

function normalizePaymentMethod(value: unknown): OrderRecord['paymentMethod'] {
  if (
    value === 'Cash on Delivery' ||
    value === 'Card Payment' ||
    value === 'Bank Transfer'
  ) {
    return value;
  }
  if (value === 'COD') return 'Cash on Delivery';
  return 'Unknown';
}

function normalizeOrderStatus(value: unknown): OrderStatus {
  if (typeof value !== 'string') return 'pending';
  const normalized = value.trim().toLowerCase();
  if (
    normalized === 'pending' ||
    normalized === 'confirmed' ||
    normalized === 'processing' ||
    normalized === 'shipped' ||
    normalized === 'delivered' ||
    normalized === 'cancelled'
  ) {
    return normalized;
  }
  return 'pending';
}

export async function validateCouponForSubtotal(
  codeRaw: string,
  subtotal: number
): Promise<{
  valid: boolean;
  discountAmount: number;
  message: string;
  couponId?: string;
  code?: string;
}> {
  const code = codeRaw.trim().toUpperCase();
  if (!code) {
    return { valid: false, discountAmount: 0, message: 'Enter a coupon code.' };
  }

  if (!isMongoConfigured()) {
    return {
      valid: false,
      discountAmount: 0,
      message: 'Database must be configured to validate promotional coupons.',
    };
  }

  await connectDB();
  const coupon = await CouponModel.findOne({ code }).lean();
  if (!coupon || !coupon.isActive) {
    return { valid: false, discountAmount: 0, message: 'Coupon code is invalid or inactive.' };
  }

  if (coupon.expiresAt && new Date(coupon.expiresAt).getTime() < Date.now()) {
    return { valid: false, discountAmount: 0, message: 'This coupon has expired.' };
  }

  if (coupon.usedCount >= coupon.maxUses) {
    return { valid: false, discountAmount: 0, message: 'This coupon has reached its usage limit.' };
  }

  if (subtotal < coupon.minOrderAmount) {
    return {
      valid: false,
      discountAmount: 0,
      message: `Minimum order of PKR ${coupon.minOrderAmount.toLocaleString('en-PK')} required.`,
    };
  }

  const rawDiscount =
    coupon.discountType === 'percentage'
      ? Math.round((subtotal * coupon.discountValue) / 100)
      : coupon.discountValue;

  const discountAmount = Math.min(subtotal, Math.max(0, rawDiscount));

  return {
    valid: true,
    discountAmount,
    message: `Applied ${coupon.code}: PKR ${discountAmount.toLocaleString('en-PK')} savings.`,
    couponId: String(coupon._id),
    code: coupon.code,
  };
}

export async function createOrderFromInput(
  input: {
    fullName: string;
    email: string;
    phone: string;
    city: string;
    address: string;
    postalCode: string;
    paymentMethod: 'Cash on Delivery' | 'Card Payment' | 'Bank Transfer';
    couponCode?: string;
    items: Array<{
      productId: string;
      quantity: number;
      selectedPurity: string;
      selectedSize: string;
    }>;
  },
  userId?: string | null
): Promise<OrderRecord> {
  await connectDB();

  const resolvedItems: Array<{
    product: mongoose.Types.ObjectId;
    name: string;
    slug: string;
    image: string;
    price: number;
    quantity: number;
    selectedPurity: string;
    selectedSize: string;
  }> = [];

  let subtotal = 0;

  for (const item of input.items) {
    let productDoc = null;
    if (mongoose.Types.ObjectId.isValid(item.productId)) {
      productDoc = await ProductModel.findById(item.productId).lean();
    } else {
      productDoc = await ProductModel.findOne({ slug: item.productId }).lean();
    }

    if (!productDoc) {
      // Check if catalog hasn't been seeded yet and match static ID
      const staticMatch = PRODUCTS.find(
        (p) => p.id === item.productId || p.slug === item.productId
      );
      if (staticMatch) {
        productDoc = await ProductModel.findOne({ slug: staticMatch.slug }).lean();
      }
      if (!productDoc && staticMatch) {
        const norm = normalizeStaticProduct(staticMatch);
        throw new Error(
          `Catalog piece "${norm.name}" is not yet seeded in MongoDB. Run database seeding from /admin or sign in to initialize the catalog.`
        );
      }
    }

    if (
      !productDoc ||
      productDoc.isActive !== true ||
      !isStorefrontJewelryProduct(
        productDoc.gender,
        productDoc.categorySlug,
        new Set([productDoc.categorySlug])
      ) ||
      !(await CategoryModel.exists({
        slug: productDoc.categorySlug,
        isActive: true,
        audience:
          productDoc.gender === 'Men'
            ? 'Men'
            : productDoc.gender === 'Unisex'
              ? { $in: ['Women', 'Men'] }
              : 'Women',
      }))
    ) {
      throw new Error(`One or more items in your bag are no longer available.`);
    }

    const unitPrice =
      productDoc.discountPrice &&
      productDoc.discountPrice > 0 &&
      productDoc.discountPrice < productDoc.price
        ? productDoc.discountPrice
        : productDoc.price;

    subtotal += unitPrice * item.quantity;

    resolvedItems.push({
      product: productDoc._id as mongoose.Types.ObjectId,
      name: productDoc.name,
      slug: productDoc.slug,
      image: productDoc.images[0] || '/images/hero_bridal_gold_set_1796227151793.jpg',
      price: unitPrice,
      quantity: item.quantity,
      selectedPurity: item.selectedPurity,
      selectedSize: item.selectedSize,
    });
  }

  let discountAmount = 0;
  let appliedCoupon = '';
  if (input.couponCode && input.couponCode.trim()) {
    const check = await validateCouponForSubtotal(input.couponCode, subtotal);
    if (!check.valid) {
      throw new Error(check.message);
    }
    discountAmount = check.discountAmount;
    appliedCoupon = check.code || '';
    if (check.couponId) {
      await CouponModel.findByIdAndUpdate(check.couponId, { $inc: { usedCount: 1 } });
    }
  }

  const netSubtotal = Math.max(0, subtotal - discountAmount);
  const shippingCost = netSubtotal >= 50000 || netSubtotal === 0 ? 0 : 450;
  const total = netSubtotal + shippingCost;
  const orderNumber = `LUX-${Date.now().toString().slice(-6)}${Math.floor(10 + Math.random() * 90)}`;

  const orderDoc = await OrderModel.create({
    orderNumber,
    user: userId && mongoose.Types.ObjectId.isValid(userId) ? userId : null,
    customerName: input.fullName,
    email: input.email,
    phone: input.phone,
    country: 'Pakistan',
    city: input.city,
    address: input.address,
    postalCode: input.postalCode,
    paymentMethod: input.paymentMethod,
    couponCode: appliedCoupon,
    discountAmount,
    subtotal,
    shippingCost,
    total,
    status: 'pending',
    items: resolvedItems,
  });

  // Decrement stock safely where available
  for (const item of resolvedItems) {
    await ProductModel.findOneAndUpdate(
      { _id: item.product, stock: { $gte: item.quantity } },
      { $inc: { stock: -item.quantity, salesRank: 1 } }
    );
  }

  return mapOrderDoc(orderDoc);
}

export async function listOrders(filter?: {
  userId?: string;
  email?: string;
  status?: string;
}): Promise<OrderRecord[]> {
  await connectDB();
  const query: Record<string, unknown> = {};
  const ownershipFilters: Record<string, unknown>[] = [];
  if (filter?.userId && mongoose.Types.ObjectId.isValid(filter.userId)) {
    const userId = new mongoose.Types.ObjectId(filter.userId);
    ownershipFilters.push(
      { user: userId },
      { customer: userId },
      { userId },
      { customerId: userId }
    );
  }
  if (filter?.email) {
    const email = filter.email.toLowerCase().trim();
    ownershipFilters.push(
      { email },
      { customerEmail: email },
      { 'customer.email': email }
    );
  }
  if (ownershipFilters.length === 1) Object.assign(query, ownershipFilters[0]);
  if (ownershipFilters.length > 1) query.$or = ownershipFilters;
  if (filter?.status && filter.status !== 'all') {
    const normalized = filter.status.trim().toLowerCase();
    query.status = {
      $in: [normalized, `${normalized[0]?.toUpperCase() ?? ''}${normalized.slice(1)}`],
    };
  }

  const docs = await OrderModel.collection
    .find(query as never)
    .sort({ createdAt: -1 })
    .toArray();
  return docs.map((d) => mapOrderDoc(d));
}

export async function updateOrderStatus(
  id: string,
  status: OrderStatus
): Promise<OrderRecord | null> {
  await connectDB();
  if (!mongoose.Types.ObjectId.isValid(id)) return null;
  const updated = await OrderModel.findByIdAndUpdate(
    id,
    { status },
    { new: true, runValidators: true }
  ).lean();
  return updated ? mapOrderDoc(updated) : null;
}
