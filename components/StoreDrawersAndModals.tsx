'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PRODUCTS,
  type LanguageCode,
  type Product,
} from '@/lib/store-data';
import {
  calculateCartSummary,
  generateReferenceId,
  validateCheckoutForm,
  type CartItem,
} from '@/lib/store-logic';
import ProductVisual from './ProductVisual';

export interface PlacedOrder {
  orderId: string;
  date: string;
  total: number;
  itemCount: number;
  address: string;
  paymentMethod: 'card' | 'cod';
}

interface CartDrawerProps {
  open: boolean;
  onClose: () => void;
  language: LanguageCode;
  cart: CartItem[];
  promoCode: string;
  hasDeliveryPass: boolean;
  onPromoCodeChange: (code: string) => void;
  onUpdateQuantity: (productId: string, delta: number) => void;
  onRemoveItem: (productId: string) => void;
  onPlaceOrder: (order: PlacedOrder) => void;
}

export function CartDrawer({
  open,
  onClose,
  language,
  cart,
  promoCode,
  hasDeliveryPass,
  onPromoCodeChange,
  onUpdateQuantity,
  onRemoveItem,
  onPlaceOrder,
}: CartDrawerProps) {
  const [draftPromo, setDraftPromo] = useState<string | null>(null);
  const promoInput = draftPromo ?? promoCode;
  const [promoFeedback, setPromoFeedback] = useState('');
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [lastOrder, setLastOrder] = useState<PlacedOrder | null>(null);

  const [fullName, setFullName] = useState('');
  const [phone, setPhone] = useState('');
  const [address, setAddress] = useState('');
  const [postalCode, setPostalCode] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'cod'>('cod');
  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  const summary = calculateCartSummary(cart, promoCode, hasDeliveryPass);
  const progressPct = Math.min(
    100,
    Math.round(
      ((summary.freeDeliveryThreshold - summary.remainingForFreeDelivery) /
        summary.freeDeliveryThreshold) *
        100
    )
  );

  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const cleaned = promoInput.trim().toUpperCase();
    onPromoCodeChange(cleaned);
    setDraftPromo(null);
    if (cleaned === 'FRESH20') {
      setPromoFeedback('FRESH20 applied: 20% off your items!');
    } else if (!cleaned) {
      setPromoFeedback('');
    } else {
      setPromoFeedback('Try code FRESH20 for 20% off.');
    }
  };

  const handleCheckoutSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateCheckoutForm({
      fullName,
      phone,
      address,
      postalCode,
      paymentMethod,
    });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const order: PlacedOrder = {
      orderId: generateReferenceId('FM'),
      date: new Date().toLocaleTimeString([], {
        hour: '2-digit',
        minute: '2-digit',
      }),
      total: summary.total,
      itemCount: summary.itemCount,
      address: `${address.trim()} (${postalCode.trim()})`,
      paymentMethod,
    };
    setLastOrder(order);
    onPlaceOrder(order);
    setStep('confirmed');
  };

  const resetToCart = () => {
    setStep('cart');
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Shopping Cart"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
          >
            {/* Header */}
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <i className="ri-shopping-bag-3-line text-xl text-[#0D5B36]" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">
                  {step === 'checkout'
                    ? 'Delivery Checkout'
                    : step === 'confirmed'
                      ? 'Order Confirmed'
                      : `Your Cart (${summary.itemCount})`}
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close cart drawer"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <i className="ri-close-line text-xl" aria-hidden="true" />
              </button>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto p-5 space-y-5">
              {step === 'confirmed' && lastOrder ? (
                <div className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3 my-6">
                  <span className="w-12 h-12 rounded-full bg-[#0D5B36] text-white inline-flex items-center justify-center">
                    <i className="ri-check-line text-2xl" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-bold text-slate-900">
                    Order #{lastOrder.orderId} Confirmed
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600">
                    Preparing your {lastOrder.itemCount} fresh grocery item(s) for
                    same-day delivery to {lastOrder.address}.
                  </p>
                  <div className="rounded-xl bg-white p-3.5 text-left text-xs space-y-1 border border-emerald-100 tabular-nums">
                    <div className="flex justify-between">
                      <span className="text-slate-500">Payment Method</span>
                      <span className="font-semibold text-slate-900">
                        {lastOrder.paymentMethod === 'cod'
                          ? 'Cash on Delivery (COD)'
                          : 'Card Payment'}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-500">Total Paid</span>
                      <span className="font-bold text-[#0D5B36]">
                        ${lastOrder.total.toFixed(2)}
                      </span>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={resetToCart}
                    className="w-full rounded-full bg-[#0D5B36] text-white py-2.5 text-xs font-semibold hover:bg-[#094729] transition-colors"
                  >
                    Continue Shopping
                  </button>
                </div>
              ) : cart.length === 0 ? (
                <div className="py-16 text-center space-y-3">
                  <span className="w-14 h-14 rounded-full bg-slate-100 text-slate-400 inline-flex items-center justify-center">
                    <i className="ri-shopping-basket-line text-2xl" aria-hidden="true" />
                  </span>
                  <p className="text-base font-bold text-slate-900">
                    Your grocery basket is empty
                  </p>
                  <p className="text-xs text-slate-500 max-w-xs mx-auto">
                    Add fresh produce, dairy, or pantry essentials to unlock free
                    delivery on orders over $50.
                  </p>
                  <button
                    type="button"
                    onClick={onClose}
                    className="rounded-full bg-[#0D5B36] text-white px-5 py-2.5 text-xs font-semibold hover:bg-[#094729]"
                  >
                    Browse Fresh Picks
                  </button>
                </div>
              ) : step === 'checkout' ? (
                <form
                  id="checkout-form"
                  onSubmit={handleCheckoutSubmit}
                  noValidate
                  className="space-y-4"
                >
                  <button
                    type="button"
                    onClick={() => setStep('cart')}
                    className="inline-flex items-center gap-1 text-xs font-semibold text-[#0D5B36] hover:underline"
                  >
                    <i className="ri-arrow-left-s-line text-base" aria-hidden="true" />
                    <span>Back to Cart</span>
                  </button>

                  <div>
                    <label
                      htmlFor="checkout-name"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Recipient Full Name
                    </label>
                    <input
                      id="checkout-name"
                      type="text"
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      placeholder="Budi Santoso"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-[#0D5B36]"
                    />
                    {errors.fullName && (
                      <p className="text-[11px] text-rose-600 mt-1">{errors.fullName}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-phone"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Phone Number
                    </label>
                    <input
                      id="checkout-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+62 812 3456 7890"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-[#0D5B36]"
                    />
                    {errors.phone && (
                      <p className="text-[11px] text-rose-600 mt-1">{errors.phone}</p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="checkout-address"
                      className="block text-xs font-semibold text-slate-700 mb-1"
                    >
                      Delivery Street Address
                    </label>
                    <textarea
                      id="checkout-address"
                      rows={2}
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="Jl. Kemang Raya No. 42, Apartment 3B"
                      className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-[#0D5B36]"
                    />
                    {errors.address && (
                      <p className="text-[11px] text-rose-600 mt-1">{errors.address}</p>
                    )}
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label
                        htmlFor="checkout-postal"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Postal Code
                      </label>
                      <input
                        id="checkout-postal"
                        type="text"
                        value={postalCode}
                        onChange={(e) => setPostalCode(e.target.value)}
                        placeholder="12730"
                        className="w-full rounded-xl border border-slate-200 px-3.5 py-2 text-sm focus:outline-none focus:border-[#0D5B36]"
                      />
                      {errors.postalCode && (
                        <p className="text-[11px] text-rose-600 mt-1">
                          {errors.postalCode}
                        </p>
                      )}
                    </div>

                    <div>
                      <label
                        htmlFor="checkout-payment"
                        className="block text-xs font-semibold text-slate-700 mb-1"
                      >
                        Payment
                      </label>
                      <select
                        id="checkout-payment"
                        value={paymentMethod}
                        onChange={(e) =>
                          setPaymentMethod(e.target.value as 'card' | 'cod')
                        }
                        className="w-full rounded-xl border border-slate-200 px-3 py-2 text-sm bg-white focus:outline-none focus:border-[#0D5B36]"
                      >
                        <option value="cod">Cash on Delivery</option>
                        <option value="card">Card / Instant Pay</option>
                      </select>
                    </div>
                  </div>
                </form>
              ) : (
                <>
                  {/* Free Delivery Progress */}
                  <div className="rounded-2xl bg-[#F4FAF6] border border-emerald-100 p-3.5 space-y-2">
                    <div className="flex items-center justify-between text-xs font-semibold text-[#0D5B36]">
                      <span>
                        {summary.remainingForFreeDelivery === 0
                          ? 'Free Delivery unlocked!'
                          : `Add $${summary.remainingForFreeDelivery.toFixed(2)} more for Free Delivery`}
                      </span>
                      <span className="tabular-nums">{progressPct}%</span>
                    </div>
                    <div className="h-2 rounded-full bg-emerald-100 overflow-hidden">
                      <div
                        className="h-full bg-[#0D5B36] rounded-full transition-all duration-300"
                        style={{ width: `${progressPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Cart Items */}
                  <div className="space-y-3">
                    {cart.map(({ product, quantity }) => {
                      const title =
                        language === 'en' ? product.name : product.nameId;
                      return (
                        <div
                          key={product.id}
                          className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-[#FAFBFB] p-3"
                        >
                          <div className="w-16 h-16 rounded-xl bg-white border border-slate-100 shrink-0 p-1">
                            <ProductVisual
                              visual={product.visual}
                              alt={title}
                              className="w-full h-full"
                            />
                          </div>

                          <div className="flex-1 min-w-0">
                            <p className="text-sm font-bold text-slate-900 truncate">
                              {title}
                            </p>
                            <p className="text-xs text-slate-500 tabular-nums">
                              ${product.price.toFixed(2)} / {product.unit}
                            </p>

                            <div className="flex items-center gap-2 mt-2">
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, -1)}
                                aria-label={`Decrease quantity of ${title}`}
                                className="w-6 h-6 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                              >
                                <i className="ri-subtract-line text-xs" aria-hidden="true" />
                              </button>
                              <span className="text-xs font-bold text-slate-900 min-w-[20px] text-center tabular-nums">
                                {quantity}
                              </span>
                              <button
                                type="button"
                                onClick={() => onUpdateQuantity(product.id, 1)}
                                aria-label={`Increase quantity of ${title}`}
                                className="w-6 h-6 rounded-full border border-slate-200 bg-white text-slate-700 hover:bg-slate-100 flex items-center justify-center"
                              >
                                <i className="ri-add-line text-xs" aria-hidden="true" />
                              </button>
                            </div>
                          </div>

                          <div className="flex flex-col items-end justify-between self-stretch">
                            <button
                              type="button"
                              onClick={() => onRemoveItem(product.id)}
                              aria-label={`Remove ${title} from cart`}
                              className="text-slate-400 hover:text-rose-600 p-1"
                            >
                              <i className="ri-delete-bin-6-line text-sm" aria-hidden="true" />
                            </button>
                            <span className="text-sm font-bold text-slate-900 tabular-nums">
                              ${(product.price * quantity).toFixed(2)}
                            </span>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Promo Code Input */}
                  <form onSubmit={handleApplyPromo} className="space-y-1.5">
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setDraftPromo(e.target.value)}
                        placeholder="Promo code (e.g. FRESH20)"
                        aria-label="Promo code"
                        className="flex-1 rounded-xl border border-slate-200 px-3.5 py-2 text-xs uppercase tracking-wide focus:outline-none focus:border-[#0D5B36]"
                      />
                      <button
                        type="submit"
                        className="rounded-xl bg-slate-900 text-white px-4 py-2 text-xs font-semibold hover:bg-slate-800"
                      >
                        Apply
                      </button>
                    </div>
                    {promoFeedback && (
                      <p className="text-[11px] font-medium text-[#0D5B36]">
                        {promoFeedback}
                      </p>
                    )}
                  </form>
                </>
              )}
            </div>

            {/* Footer Summary */}
            {cart.length > 0 && step !== 'confirmed' && (
              <div className="p-5 border-t border-slate-100 bg-[#FAFBFB] space-y-3">
                <div className="space-y-1.5 text-xs tabular-nums">
                  <div className="flex justify-between text-slate-600">
                    <span>Subtotal</span>
                    <span>${summary.subtotal.toFixed(2)}</span>
                  </div>
                  {summary.discount > 0 && (
                    <div className="flex justify-between text-[#0D5B36] font-semibold">
                      <span>Promo ({summary.appliedPromo})</span>
                      <span>-${summary.discount.toFixed(2)}</span>
                    </div>
                  )}
                  <div className="flex justify-between text-slate-600">
                    <span>Delivery</span>
                    <span>
                      {summary.deliveryFee === 0
                        ? 'Free'
                        : `$${summary.deliveryFee.toFixed(2)}`}
                    </span>
                  </div>
                  <div className="flex justify-between text-sm font-extrabold text-slate-900 pt-1.5 border-t border-slate-200">
                    <span>Total</span>
                    <span>${summary.total.toFixed(2)}</span>
                  </div>
                </div>

                {step === 'cart' ? (
                  <button
                    type="button"
                    onClick={() => setStep('checkout')}
                    className="w-full rounded-full bg-[#0D5B36] hover:bg-[#094729] text-white py-3 text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                  >
                    Proceed to Checkout
                  </button>
                ) : (
                  <button
                    type="submit"
                    form="checkout-form"
                    className="w-full rounded-full bg-[#0D5B36] hover:bg-[#094729] text-white py-3 text-xs sm:text-sm font-semibold shadow-sm transition-colors"
                  >
                    Confirm Order (${summary.total.toFixed(2)})
                  </button>
                )}
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface WishlistDrawerProps {
  open: boolean;
  onClose: () => void;
  language: LanguageCode;
  wishlistIds: string[];
  onRemoveWishlist: (id: string) => void;
  onMoveToCart: (product: Product) => void;
}

export function WishlistDrawer({
  open,
  onClose,
  language,
  wishlistIds,
  onRemoveWishlist,
  onMoveToCart,
}: WishlistDrawerProps) {
  const savedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex justify-end"
          role="dialog"
          aria-modal="true"
          aria-label="Saved Wishlist"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/40 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', damping: 28, stiffness: 280 }}
            className="relative z-10 w-full max-w-md bg-white h-full shadow-2xl flex flex-col"
          >
            <div className="px-5 py-4 border-b border-slate-100 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <i className="ri-heart-fill text-xl text-rose-500" aria-hidden="true" />
                <h2 className="text-base font-bold text-slate-900">
                  Saved Wishlist ({savedProducts.length})
                </h2>
              </div>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close wishlist drawer"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <i className="ri-close-line text-xl" aria-hidden="true" />
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-5 space-y-3">
              {savedProducts.length === 0 ? (
                <div className="py-16 text-center space-y-2">
                  <i className="ri-heart-add-line text-3xl text-slate-300" aria-hidden="true" />
                  <p className="text-sm font-semibold text-slate-800">
                    No saved items yet
                  </p>
                  <p className="text-xs text-slate-500">
                    Tap the heart icon on any grocery item to save it here.
                  </p>
                </div>
              ) : (
                savedProducts.map((product) => {
                  const title = language === 'en' ? product.name : product.nameId;
                  return (
                    <div
                      key={product.id}
                      className="flex items-center gap-3 rounded-2xl border border-slate-100 bg-[#FAFBFB] p-3"
                    >
                      <div className="w-16 h-16 rounded-xl bg-white border border-slate-100 shrink-0 p-1">
                        <ProductVisual
                          visual={product.visual}
                          alt={title}
                          className="w-full h-full"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <p className="text-sm font-bold text-slate-900 truncate">
                          {title}
                        </p>
                        <p className="text-xs text-slate-500 tabular-nums">
                          ${product.price.toFixed(2)} / {product.unit}
                        </p>
                        <div className="flex items-center gap-2 mt-2">
                          <button
                            type="button"
                            onClick={() => onMoveToCart(product)}
                            className="rounded-full bg-[#0D5B36] text-white px-3 py-1 text-[11px] font-semibold hover:bg-[#094729]"
                          >
                            Add to Cart
                          </button>
                          <button
                            type="button"
                            onClick={() => onRemoveWishlist(product.id)}
                            className="text-[11px] font-medium text-slate-500 hover:text-rose-600"
                          >
                            Remove
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface ProductQuickViewModalProps {
  product: Product | null;
  language: LanguageCode;
  isWishlisted: boolean;
  onClose: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export function ProductQuickViewModal({
  product,
  language,
  isWishlisted,
  onClose,
  onToggleWishlist,
  onAddToCart,
}: ProductQuickViewModalProps) {
  const [qtyState, setQtyState] = useState<{ id: string; count: number }>({
    id: '',
    count: 1,
  });
  const qty = product && qtyState.id === product.id ? qtyState.count : 1;
  const setQty = (updater: (current: number) => number) => {
    if (!product) return;
    setQtyState((prev) => ({
      id: product.id,
      count: updater(prev.id === product.id ? prev.count : 1),
    }));
  };

  return (
    <AnimatePresence>
      {product && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={product.name}
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-lg rounded-3xl bg-white p-6 shadow-2xl border border-slate-100"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Close product details"
              className="absolute top-4 right-4 w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
            >
              <i className="ri-close-line text-xl" aria-hidden="true" />
            </button>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 items-center">
              <div className="h-52 rounded-2xl bg-[#F8FAFC] flex items-center justify-center p-4">
                <ProductVisual
                  visual={product.visual}
                  alt={product.name}
                  className="w-40 h-40"
                />
              </div>

              <div className="space-y-3">
                <p className="text-[11px] font-semibold text-[#0D5B36]">
                  {product.origin}
                </p>
                <h3 className="text-xl font-bold text-slate-900 leading-tight">
                  {language === 'en' ? product.name : product.nameId}
                </h3>
                <p className="text-xs text-slate-600 leading-relaxed">
                  {language === 'en' ? product.description : product.descriptionId}
                </p>
                <p className="text-[11px] text-slate-500">{product.nutritionNote}</p>

                <div className="flex items-baseline gap-2 pt-1 tabular-nums">
                  <span className="text-2xl font-extrabold text-slate-900">
                    ${product.price.toFixed(2)}
                  </span>
                  <span className="text-xs text-slate-500">/ {product.unit}</span>
                  {product.originalPrice && (
                    <span className="text-xs text-slate-400 line-through">
                      ${product.originalPrice.toFixed(2)}
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2.5 pt-2">
                  <div className="inline-flex items-center rounded-full border border-slate-200 px-2 py-1 gap-2">
                    <button
                      type="button"
                      onClick={() => setQty((q) => Math.max(1, q - 1))}
                      aria-label="Decrease quantity"
                      className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center"
                    >
                      <i className="ri-subtract-line text-xs" aria-hidden="true" />
                    </button>
                    <span className="text-xs font-bold tabular-nums w-4 text-center">
                      {qty}
                    </span>
                    <button
                      type="button"
                      onClick={() => setQty((q) => q + 1)}
                      aria-label="Increase quantity"
                      className="w-6 h-6 rounded-full hover:bg-slate-100 flex items-center justify-center"
                    >
                      <i className="ri-add-line text-xs" aria-hidden="true" />
                    </button>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      onAddToCart(product, qty);
                      onClose();
                    }}
                    className="flex-1 rounded-full bg-[#0D5B36] hover:bg-[#094729] text-white py-2.5 px-4 text-xs font-semibold transition-colors"
                  >
                    Add to Cart
                  </button>

                  <button
                    type="button"
                    onClick={() => onToggleWishlist(product.id)}
                    aria-label="Toggle wishlist"
                    className={`w-9 h-9 rounded-full border flex items-center justify-center ${
                      isWishlisted
                        ? 'border-rose-200 bg-rose-50 text-rose-500'
                        : 'border-slate-200 text-slate-500 hover:text-rose-500'
                    }`}
                  >
                    <i
                      className={isWishlisted ? 'ri-heart-fill' : 'ri-heart-line'}
                      aria-hidden="true"
                    />
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}

interface OrdersAndPassModalProps {
  open: boolean;
  onClose: () => void;
  orders: PlacedOrder[];
  hasDeliveryPass: boolean;
  onToggleDeliveryPass: () => void;
}

export function OrdersAndPassModal({
  open,
  onClose,
  orders,
  hasDeliveryPass,
  onToggleDeliveryPass,
}: OrdersAndPassModalProps) {
  return (
    <AnimatePresence>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Orders and Delivery Pass"
        >
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 bg-slate-900/45 backdrop-blur-[2px]"
          />

          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="relative z-10 w-full max-w-md rounded-3xl bg-white p-6 shadow-2xl border border-slate-100 space-y-5"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-lg font-bold text-slate-900">
                Account &amp; Delivery Pass
              </h3>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close account modal"
                className="w-8 h-8 rounded-full hover:bg-slate-100 flex items-center justify-center text-slate-500"
              >
                <i className="ri-close-line text-xl" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl bg-gradient-to-br from-[#0D5B36] to-[#1A844F] text-white p-4 space-y-2">
              <div className="flex items-center justify-between">
                <span className="text-xs font-bold uppercase tracking-wider text-[#9BF96E]">
                  60-Day Delivery Pass
                </span>
                <i className="ri-truck-fill text-lg text-[#9BF96E]" aria-hidden="true" />
              </div>
              <p className="text-xs text-white/90">
                Enjoy $0 delivery fees on every fresh order with zero minimum basket.
              </p>
              <button
                type="button"
                onClick={onToggleDeliveryPass}
                className="mt-1 rounded-full bg-white text-[#0D5B36] px-4 py-1.5 text-xs font-bold hover:bg-emerald-50 transition-colors"
              >
                {hasDeliveryPass ? 'Delivery Pass Active' : 'Activate Free 60-Day Pass'}
              </button>
            </div>

            <div className="space-y-2.5">
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-500">
                Recent Orders ({orders.length})
              </h4>
              {orders.length === 0 ? (
                <p className="text-xs text-slate-500 py-3">
                  No orders placed yet in this session. Add items to your cart to place
                  an order.
                </p>
              ) : (
                <div className="space-y-2 max-h-48 overflow-y-auto">
                  {orders.map((ord) => (
                    <div
                      key={ord.orderId}
                      className="rounded-xl border border-slate-200 p-3 text-xs flex items-center justify-between tabular-nums"
                    >
                      <div>
                        <p className="font-bold text-slate-900">#{ord.orderId}</p>
                        <p className="text-slate-500">
                          {ord.itemCount} items · {ord.date}
                        </p>
                      </div>
                      <span className="font-bold text-[#0D5B36]">
                        ${ord.total.toFixed(2)}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
