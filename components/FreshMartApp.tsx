'use client';

import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  PRODUCTS,
  TRANSLATIONS,
  type CategorySlug,
  type FeatureHighlight,
  type LanguageCode,
  type Product,
} from '@/lib/store-data';
import {
  addToCart,
  removeFromCart,
  toggleWishlist,
  updateCartQuantity,
  type CartItem,
} from '@/lib/store-logic';
import LenisProvider, { useSmoothScroll } from './LenisProvider';
import Navbar from './Navbar';
import HeroSection from './HeroSection';
import CategoriesSection from './CategoriesSection';
import ProductCatalogSections from './ProductCatalogSections';
import AboutPolicyFaqContact from './AboutPolicyFaqContact';
import Footer from './Footer';
import BackToTopButton from './BackToTopButton';
import {
  CartDrawer,
  OrdersAndPassModal,
  ProductQuickViewModal,
  WishlistDrawer,
  type PlacedOrder,
} from './StoreDrawersAndModals';

const INITIAL_WISHLIST = [
  'fresh-vegetables-bundle',
  'fresh-mangoes',
  'organic-strawberries',
  'sweet-pomegranates',
  'fresh-green-spinach',
  'farm-milk-eggs',
];

const INITIAL_CART: CartItem[] = [
  { product: PRODUCTS[3], quantity: 1 }, // Fresh Green Spinach
  { product: PRODUCTS[5], quantity: 1 }, // Fresh Mangoes
];

function FreshMartContent() {
  const { scrollToSection } = useSmoothScroll();

  const [language, setLanguage] = useState<LanguageCode>('en');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<CategorySlug>('all');
  const [onlySale, setOnlySale] = useState(false);
  const [activePolicyTab, setActivePolicyTab] = useState<'faq' | 'policy'>('faq');

  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART);
  const [wishlistIds, setWishlistIds] = useState<string[]>(INITIAL_WISHLIST);
  const [promoCode, setPromoCode] = useState('');
  const [hasDeliveryPass, setHasDeliveryPass] = useState(false);
  const [orders, setOrders] = useState<PlacedOrder[]>([]);

  const [cartOpen, setCartOpen] = useState(false);
  const [wishlistOpen, setWishlistOpen] = useState(false);
  const [ordersOpen, setOrdersOpen] = useState(false);
  const [quickViewProduct, setQuickViewProduct] = useState<Product | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const t = TRANSLATIONS[language];

  const featuredHeroProduct = useMemo(
    () => PRODUCTS.find((p) => p.isFeaturedHero) ?? PRODUCTS[0],
    []
  );

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    window.setTimeout(() => {
      setToastMessage((prev) => (prev === msg ? null : prev));
    }, 2400);
  };

  const handleAddToCart = (product: Product, quantity = 1) => {
    setCart((prev) => addToCart(prev, product, quantity));
    const label = language === 'en' ? product.name : product.nameId;
    showToast(`${label} added to cart`);
  };

  const handleToggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      const next = toggleWishlist(prev, productId);
      const prod = PRODUCTS.find((p) => p.id === productId);
      if (prod) {
        const label = language === 'en' ? prod.name : prod.nameId;
        showToast(exists ? `${label} removed from wishlist` : `${label} saved to wishlist`);
      }
      return next;
    });
  };

  const handleFeatureAction = (item: FeatureHighlight) => {
    if (item.filterAction === 'sale') {
      setOnlySale(true);
      setActiveCategory('all');
      scrollToSection('trending');
      return;
    }
    if (item.filterAction === 'delivery-pass') {
      setOrdersOpen(true);
      return;
    }
    if (item.filterAction === 'new') {
      setActiveCategory('all');
      setOnlySale(false);
      scrollToSection('trending');
      return;
    }
    scrollToSection(item.targetSection);
  };

  const handleApplyPromoFromCard = (code: string) => {
    setPromoCode(code);
    setCartOpen(true);
    showToast(`Promo code ${code} applied (20% off)`);
  };

  const handlePlaceOrder = (order: PlacedOrder) => {
    setOrders((prev) => [order, ...prev]);
    setCart([]);
    setPromoCode('');
  };

  const handleClearFilters = () => {
    setSearchQuery('');
    setActiveCategory('all');
    setOnlySale(false);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F6F7F8]">
      <Navbar
        language={language}
        onLanguageChange={setLanguage}
        searchQuery={searchQuery}
        onSearchChange={(val) => {
          setSearchQuery(val);
        }}
        wishlistCount={wishlistIds.length}
        cartCount={cartCount}
        onOpenWishlist={() => setWishlistOpen(true)}
        onOpenCart={() => setCartOpen(true)}
        onSelectCategory={(slug) => {
          setActiveCategory(slug);
          setOnlySale(false);
        }}
        onSelectSaleFilter={() => {
          setOnlySale(true);
          setActiveCategory('all');
        }}
        onSelectPolicyTab={setActivePolicyTab}
        onOpenOrdersModal={() => setOrdersOpen(true)}
      />

      <main className="flex-1">
        <HeroSection
          language={language}
          featuredProduct={featuredHeroProduct}
          onQuickViewProduct={setQuickViewProduct}
          onAddFeaturedToCart={(prod) => handleAddToCart(prod, 1)}
          onFeatureAction={handleFeatureAction}
        />

        <CategoriesSection
          language={language}
          activeCategory={activeCategory}
          onSelectCategory={(slug) => {
            setActiveCategory(slug);
            setOnlySale(false);
          }}
        />

        <ProductCatalogSections
          language={language}
          searchQuery={searchQuery}
          activeCategory={activeCategory}
          onlySale={onlySale}
          wishlistIds={wishlistIds}
          onCategoryChange={(slug) => {
            setActiveCategory(slug);
            setOnlySale(false);
          }}
          onToggleSale={setOnlySale}
          onClearFilters={handleClearFilters}
          onToggleWishlist={handleToggleWishlist}
          onAddToCart={(prod) => handleAddToCart(prod, 1)}
          onQuickView={setQuickViewProduct}
          onApplyPromoCode={handleApplyPromoFromCard}
        />

        <AboutPolicyFaqContact
          language={language}
          activePolicyTab={activePolicyTab}
          onPolicyTabChange={setActivePolicyTab}
        />
      </main>

      <Footer
        language={language}
        onSelectPolicyTab={setActivePolicyTab}
        onSelectSaleFilter={() => {
          setOnlySale(true);
          setActiveCategory('all');
        }}
      />

      <BackToTopButton label={t.backToTop} />

      <CartDrawer
        open={cartOpen}
        onClose={() => setCartOpen(false)}
        language={language}
        cart={cart}
        promoCode={promoCode}
        hasDeliveryPass={hasDeliveryPass}
        onPromoCodeChange={setPromoCode}
        onUpdateQuantity={(id, delta) =>
          setCart((prev) => updateCartQuantity(prev, id, delta))
        }
        onRemoveItem={(id) => setCart((prev) => removeFromCart(prev, id))}
        onPlaceOrder={handlePlaceOrder}
      />

      <WishlistDrawer
        open={wishlistOpen}
        onClose={() => setWishlistOpen(false)}
        language={language}
        wishlistIds={wishlistIds}
        onRemoveWishlist={handleToggleWishlist}
        onMoveToCart={(prod) => {
          handleAddToCart(prod, 1);
        }}
      />

      <ProductQuickViewModal
        product={quickViewProduct}
        language={language}
        isWishlisted={
          quickViewProduct ? wishlistIds.includes(quickViewProduct.id) : false
        }
        onClose={() => setQuickViewProduct(null)}
        onToggleWishlist={handleToggleWishlist}
        onAddToCart={handleAddToCart}
      />

      <OrdersAndPassModal
        open={ordersOpen}
        onClose={() => setOrdersOpen(false)}
        orders={orders}
        hasDeliveryPass={hasDeliveryPass}
        onToggleDeliveryPass={() => {
          setHasDeliveryPass((v) => !v);
          showToast(
            hasDeliveryPass
              ? 'Delivery Pass paused'
              : '60-Day Free Delivery Pass activated!'
          );
        }}
      />

      {/* Non-blocking Live Toast Feedback */}
      <AnimatePresence>
        {toastMessage && (
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 18 }}
            transition={{ duration: 0.2 }}
            role="status"
            aria-live="polite"
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-slate-900 text-white px-5 py-2.5 text-xs font-semibold shadow-xl flex items-center gap-2 whitespace-nowrap"
          >
            <i className="ri-check-line text-[#85F25D] text-sm" aria-hidden="true" />
            <span>{toastMessage}</span>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default function FreshMartApp() {
  return (
    <LenisProvider>
      <FreshMartContent />
    </LenisProvider>
  );
}
