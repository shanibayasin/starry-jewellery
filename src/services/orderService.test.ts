import assert from 'node:assert/strict';
import test from 'node:test';
import { mapOrderDoc } from './orderService';

test('maps legacy cartItems and totalAmount without inventing order values', () => {
  const order = mapOrderDoc({
    _id: 'legacy-order-id',
    name: 'Customer',
    address: 'Old address',
    status: 'Delivered',
    totalAmount: 32000,
    cartItems: [
      { name: 'Legacy ring', price: 16000, quantity: 2 },
    ],
  });

  assert.equal(order.id, 'legacy-order-id');
  assert.equal(order.orderNumber, 'legacy-order-id');
  assert.equal(order.total, 32000);
  assert.equal(order.customerName, 'Customer');
  assert.equal(order.status, 'delivered');
  assert.equal(order.paymentMethod, 'Unknown');
  assert.equal(order.items[0]?.quantity, 2);
  assert.equal(order.items[0]?.productId, '');
});

test('maps legacy products aliases and retains image and variant values', () => {
  const order = mapOrderDoc({
    _id: 'legacy-order-id',
    customerName: 'Customer',
    status: 'Shipped',
    total: 90000,
    products: [
      {
        productId: 'original-product-ref',
        name: 'Legacy earrings',
        image: 'https://res.cloudinary.com/store/image/upload/earrings.jpg',
        price: 90000,
        quantity: 1,
        color: 'Gold',
        size: 'Standard',
      },
    ],
  });

  assert.equal(order.status, 'shipped');
  assert.equal(order.items[0]?.productId, 'original-product-ref');
  assert.equal(order.items[0]?.image, 'https://res.cloudinary.com/store/image/upload/earrings.jpg');
  assert.equal(order.items[0]?.selectedPurity, 'Gold');
  assert.equal(order.items[0]?.selectedSize, 'Standard');
});

test('keeps current order fields and account ownership mapping intact', () => {
  const order = mapOrderDoc({
    _id: 'modern-order-id',
    orderNumber: 'LUX-123456',
    user: 'user-id',
    customerName: 'Customer',
    email: 'customer@example.com',
    status: 'pending',
    paymentMethod: 'Cash on Delivery',
    subtotal: 1000,
    shippingCost: 450,
    total: 1450,
    items: [],
  });

  assert.equal(order.orderNumber, 'LUX-123456');
  assert.equal(order.userId, 'user-id');
  assert.equal(order.paymentMethod, 'Cash on Delivery');
  assert.equal(order.total, 1450);
});
