import test from 'node:test';
import assert from 'node:assert/strict';
import { PRODUCTS } from './store-data';
import {
  addToCart,
  calculateCartSummary,
  filterProducts,
  removeFromCart,
  toggleWishlist,
  updateCartQuantity,
  validateCheckoutForm,
  validateContactForm,
} from './store-logic';

test('filterProducts filters by search query, category, and sale status', () => {
  const spinachMatches = filterProducts(PRODUCTS, {
    search: 'spinach',
    category: 'all',
    onlySale: false,
  });
  assert.equal(spinachMatches.length, 1);
  assert.equal(spinachMatches[0].id, 'fresh-green-spinach');

  const fruitSales = filterProducts(PRODUCTS, {
    search: '',
    category: 'fruits',
    onlySale: true,
  });
  assert.ok(fruitSales.length >= 2);
  assert.ok(fruitSales.every((p) => p.category === 'fruits' && p.isOnSale));
});

test('cart operations add, increment, decrement, and remove items cleanly', () => {
  const spinach = PRODUCTS.find((p) => p.id === 'fresh-green-spinach')!;
  const mangoes = PRODUCTS.find((p) => p.id === 'fresh-mangoes')!;

  let cart = addToCart([], spinach, 2);
  cart = addToCart(cart, mangoes, 1);
  cart = addToCart(cart, spinach, 1);
  assert.equal(cart.length, 2);
  assert.equal(cart[0].quantity, 3);

  cart = updateCartQuantity(cart, spinach.id, -3);
  assert.equal(cart.length, 1);
  assert.equal(cart[0].product.id, mangoes.id);

  cart = removeFromCart(cart, mangoes.id);
  assert.equal(cart.length, 0);
});

test('calculateCartSummary enforces $50 free delivery threshold and FRESH20 promo', () => {
  const basket = PRODUCTS.find((p) => p.id === 'fresh-vegetables-bundle')!; // $18
  const cartTwo = addToCart([], basket, 2); // $36 subtotal

  const standard = calculateCartSummary(cartTwo, '');
  assert.equal(standard.subtotal, 36);
  assert.equal(standard.deliveryFee, 4.99);
  assert.equal(standard.remainingForFreeDelivery, 14);
  assert.equal(standard.total, 40.99);

  const promoApplied = calculateCartSummary(cartTwo, 'fresh20');
  assert.equal(promoApplied.appliedPromo, 'FRESH20');
  assert.equal(promoApplied.discount, 7.2);
  assert.equal(promoApplied.deliveryFee, 4.99);

  const cartThree = addToCart([], basket, 3); // $54 subtotal >= $50
  const freeShipping = calculateCartSummary(cartThree, '');
  assert.equal(freeShipping.deliveryFee, 0);
  assert.equal(freeShipping.remainingForFreeDelivery, 0);
  assert.equal(freeShipping.total, 54);
});

test('toggleWishlist adds and removes product ids idempotently', () => {
  const once = toggleWishlist([], 'fresh-mangoes');
  assert.deepEqual(once, ['fresh-mangoes']);
  const twice = toggleWishlist(once, 'fresh-mangoes');
  assert.deepEqual(twice, []);
});

test('validateContactForm and validateCheckoutForm reject invalid inputs and accept valid submissions', () => {
  const badContact = validateContactForm({
    name: 'A',
    email: 'invalid-email',
    topic: '',
    message: 'short',
  });
  assert.equal(badContact.valid, false);
  assert.ok(badContact.errors.name);
  assert.ok(badContact.errors.email);
  assert.ok(badContact.errors.topic);
  assert.ok(badContact.errors.message);

  const goodContact = validateContactForm({
    name: 'Siti Rahma',
    email: 'siti@example.com',
    topic: 'Delivery Inquiry',
    message: 'When will my morning fresh produce basket arrive today?',
  });
  assert.equal(goodContact.valid, true);

  const badCheckout = validateCheckoutForm({
    fullName: '',
    phone: '123',
    address: 'abc',
    postalCode: '',
    paymentMethod: 'cod',
  });
  assert.equal(badCheckout.valid, false);

  const goodCheckout = validateCheckoutForm({
    fullName: 'Budi Santoso',
    phone: '08123456789',
    address: 'Jl. Kemang Raya No. 42, Jakarta',
    postalCode: '12730',
    paymentMethod: 'cod',
  });
  assert.equal(goodCheckout.valid, true);
});
