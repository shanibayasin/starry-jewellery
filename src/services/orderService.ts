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
  const items = Array.isArray(doc.items) ? doc.items : [];
  return {
    id: String(doc._id),
    orderNumber: String(doc.orderNumber),
    customerName: String(doc.customerName),
    email: String(doc.email),
    phone: String(doc.phone),
    country: String(doc.country || 'Pakistan'),
    city: String(doc.city),
    address: String(doc.address),
    postalCode: String(doc.postalCode),
    paymentMethod: doc.paymentMethod as OrderRecord['paymentMethod'],
    couponCode: (doc.couponCode as string | undefined) || '',
    discountAmount: Number(doc.discountAmount ?? 0),
    subtotal: Number(doc.subtotal ?? 0),
    shippingCost: Number(doc.shippingCost ?? 0),
    total: Number(doc.total ?? 0),
    status: (doc.status as OrderStatus) || 'pending',
    items: items.map((item) => ({
      productId: String(item.product),
      name: String(item.name),
      slug: String(item.slug),
      image: String(item.image),
      price: Number(item.price),
      quantity: Number(item.quantity),
      selectedPurity: String(item.selectedPurity),
      selectedSize: String(item.selectedSize),
    })),
    createdAt: doc.createdAt ? new Date(String(doc.createdAt)).toISOString() : new Date().toISOString(),
  };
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
  if (filter?.userId && mongoose.Types.ObjectId.isValid(filter.userId)) {
    query.user = filter.userId;
  }
  if (filter?.email) {
    query.email = filter.email.toLowerCase().trim();
  }
  if (filter?.status && filter.status !== 'all') {
    query.status = filter.status;
  }

  const docs = await OrderModel.find(query).sort({ createdAt: -1 }).lean();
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
