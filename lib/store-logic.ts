import type { CategorySlug, Product } from './store-data';

export interface CartItem {
  product: Product;
  quantity: number;
}

export interface ProductFilterOptions {
  search: string;
  category: CategorySlug;
  onlySale: boolean;
}

export interface CartSummary {
  subtotal: number;
  discount: number;
  deliveryFee: number;
  total: number;
  freeDeliveryThreshold: number;
  remainingForFreeDelivery: number;
  itemCount: number;
  appliedPromo: string | null;
}

export interface ContactFormInput {
  name: string;
  email: string;
  topic: string;
  message: string;
}

export interface CheckoutFormInput {
  fullName: string;
  phone: string;
  address: string;
  postalCode: string;
  paymentMethod: 'card' | 'cod';
}

export interface ValidationResult {
  valid: boolean;
  errors: Record<string, string>;
}

export const FREE_DELIVERY_THRESHOLD = 50;
export const STANDARD_DELIVERY_FEE = 4.99;

export function filterProducts(
  products: Product[],
  options: ProductFilterOptions
): Product[] {
  const query = options.search.trim().toLowerCase();

  return products.filter((product) => {
    if (options.category !== 'all' && product.category !== options.category) {
      return false;
    }
    if (options.onlySale && !product.isOnSale) {
      return false;
    }
    if (!query) {
      return true;
    }
    return (
      product.name.toLowerCase().includes(query) ||
      product.nameId.toLowerCase().includes(query) ||
      product.category.toLowerCase().includes(query) ||
      product.supplier.toLowerCase().includes(query) ||
      product.origin.toLowerCase().includes(query)
    );
  });
}

export function addToCart(
  cart: CartItem[],
  product: Product,
  quantity = 1
): CartItem[] {
  const safeQuantity = Math.max(1, Math.floor(quantity));
  const existing = cart.find((item) => item.product.id === product.id);
  if (existing) {
    return cart.map((item) =>
      item.product.id === product.id
        ? { ...item, quantity: item.quantity + safeQuantity }
        : item
    );
  }
  return [...cart, { product, quantity: safeQuantity }];
}

export function updateCartQuantity(
  cart: CartItem[],
  productId: string,
  delta: number
): CartItem[] {
  return cart
    .map((item) =>
      item.product.id === productId
        ? { ...item, quantity: item.quantity + delta }
        : item
    )
    .filter((item) => item.quantity > 0);
}

export function removeFromCart(cart: CartItem[], productId: string): CartItem[] {
  return cart.filter((item) => item.product.id !== productId);
}

export function toggleWishlist(
  wishlistIds: string[],
  productId: string
): string[] {
  if (wishlistIds.includes(productId)) {
    return wishlistIds.filter((id) => id !== productId);
  }
  return [...wishlistIds, productId];
}

export function calculateCartSummary(
  cart: CartItem[],
  promoCode = '',
  hasDeliveryPass = false
): CartSummary {
  const subtotal = roundCurrency(
    cart.reduce((sum, item) => sum + item.product.price * item.quantity, 0)
  );
  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  const normalizedPromo = promoCode.trim().toUpperCase();
  const isFresh20 = normalizedPromo === 'FRESH20' && subtotal > 0;
  const discount = isFresh20 ? roundCurrency(subtotal * 0.2) : 0;
  const discountedSubtotal = roundCurrency(Math.max(0, subtotal - discount));

  const qualifiesFreeDelivery =
    subtotal === 0 ||
    hasDeliveryPass ||
    discountedSubtotal >= FREE_DELIVERY_THRESHOLD;

  const deliveryFee = qualifiesFreeDelivery ? 0 : STANDARD_DELIVERY_FEE;
  const total = roundCurrency(discountedSubtotal + deliveryFee);
  const remainingForFreeDelivery =
    subtotal === 0 || qualifiesFreeDelivery
      ? 0
      : roundCurrency(Math.max(0, FREE_DELIVERY_THRESHOLD - discountedSubtotal));

  return {
    subtotal,
    discount,
    deliveryFee,
    total,
    freeDeliveryThreshold: FREE_DELIVERY_THRESHOLD,
    remainingForFreeDelivery,
    itemCount,
    appliedPromo: isFresh20 ? 'FRESH20' : null,
  };
}

export function validateContactForm(input: ContactFormInput): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.name.trim() || input.name.trim().length < 2) {
    errors.name = 'Please enter your full name (at least 2 characters).';
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }
  if (!input.topic.trim()) {
    errors.topic = 'Please select a support topic.';
  }
  if (!input.message.trim() || input.message.trim().length < 10) {
    errors.message = 'Please include at least 10 characters in your message.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

export function validateCheckoutForm(
  input: CheckoutFormInput
): ValidationResult {
  const errors: Record<string, string> = {};

  if (!input.fullName.trim() || input.fullName.trim().length < 2) {
    errors.fullName = 'Recipient name is required.';
  }
  const digits = input.phone.replace(/\D/g, '');
  if (digits.length < 7) {
    errors.phone = 'Please enter a valid phone number.';
  }
  if (!input.address.trim() || input.address.trim().length < 6) {
    errors.address = 'Please enter a complete street delivery address.';
  }
  if (!input.postalCode.trim() || input.postalCode.trim().length < 4) {
    errors.postalCode = 'Postal code is required.';
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

let referenceSequence = 1042;
export function generateReferenceId(prefix = 'FM'): string {
  referenceSequence += 1;
  return `${prefix}-${referenceSequence}`;
}

