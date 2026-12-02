'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import bannerProduceImg from '@/src/assets/images/banner_fresh_produce_1796222299956.jpg';
import promoDeliveryImg from '@/src/assets/images/promo_free_delivery_1796222302223.jpg';
import promoFamilyImg from '@/src/assets/images/promo_family_groceries_1796222301777.jpg';
import vegetablesBasketImg from '@/src/assets/images/produce_vegetables_basket_1796222301689.jpg';
import {
  CATEGORIES,
  PRODUCTS,
  TRANSLATIONS,
  type CategorySlug,
  type LanguageCode,
  type Product,
} from '@/lib/store-data';
import { filterProducts } from '@/lib/store-logic';
import WordRevealHeading from './WordRevealHeading';
import ProductCard from './ProductCard';
import { useSmoothScroll } from './LenisProvider';

interface ProductCatalogSectionsProps {
  language: LanguageCode;
  searchQuery: string;
  activeCategory: CategorySlug;
  onlySale: boolean;
  wishlistIds: string[];
  onCategoryChange: (slug: CategorySlug) => void;
  onToggleSale: (value: boolean) => void;
  onClearFilters: () => void;
  onToggleWishlist: (id: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  onApplyPromoCode: (code: string) => void;
}

export default function ProductCatalogSections({
  language,
  searchQuery,
  activeCategory,
  onlySale,
  wishlistIds,
  onCategoryChange,
  onToggleSale,
  onClearFilters,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  onApplyPromoCode,
}: ProductCatalogSectionsProps) {
  const t = TRANSLATIONS[language];
  const { scrollToSection } = useSmoothScroll();

  const [expandFreshPicks, setExpandFreshPicks] = useState(false);
  const [expandTrending, setExpandTrending] = useState(false);
  const [expandPopular, setExpandPopular] = useState(false);

  const freshPicksList = PRODUCTS.filter((p) => p.section === 'fresh-picks');
  const visibleFreshPicks = expandFreshPicks
    ? freshPicksList
    : freshPicksList.slice(1, 6);

  const filteredTrending = filterProducts(PRODUCTS, {
    search: searchQuery,
    category: activeCategory,
    onlySale,
  });

  const trendingItemsSource =
    searchQuery.trim() || activeCategory !== 'all' || onlySale
      ? filteredTrending
      : PRODUCTS.filter((p) => p.section === 'trending');

  const visibleTrending = expandTrending
    ? trendingItemsSource
    : trendingItemsSource.slice(0, 8);

  const popularBase = PRODUCTS.filter((p) =>
    [
      'sweet-pomegranates',
      'seedless-green-grapes',
      'fresh-mangoes',
      'fresh-chicken-breast',
      'organic-red-tomatoes',
      'organic-strawberries',
    ].includes(p.id)
  );
  const visiblePopular = expandPopular ? popularBase : popularBase.slice(0, 4);

  const hasActiveFilter =
    Boolean(searchQuery.trim()) || activeCategory !== 'all' || onlySale;

  return (
    <>
      {/* Today's Fresh Picks */}
      <section
        id="fresh-picks"
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8"
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <WordRevealHeading
            text={t.todaysFreshPicks}
            className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900"
          />
          <button
            type="button"
            onClick={() => setExpandFreshPicks((v) => !v)}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0D5B36] transition-colors whitespace-nowrap"
          >
            <span>{expandFreshPicks ? t.showLess : t.showAll}</span>
            <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3.5 sm:gap-4">
          {visibleFreshPicks.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              language={language}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              index={idx}
            />
          ))}
        </div>
      </section>

      {/* Mid-Page Full-Width Sky Produce Banner + 3-Card Promo Row */}
      <section
        id="promo-deals"
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 space-y-5"
      >
        {/* Full-Width Sky Produce Banner matching reference */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.45 }}
          className="relative rounded-[26px] overflow-hidden bg-[#D9EFFB] border border-sky-100 shadow-sm min-h-[300px] sm:min-h-[340px] flex items-center"
        >
          <Image
            src={bannerProduceImg}
            alt="Wicker basket overflowing with fresh vegetables and fruits"
            fill
            sizes="(max-width: 768px) 100vw, 1360px"
            className="object-cover object-left"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#E5F4FD]/95 via-[#E5F4FD]/60 to-transparent md:bg-gradient-to-r md:from-transparent md:via-[#D5EEFC]/75 md:to-[#DFF3FD]/95" />

          <div className="relative z-10 w-full md:w-[48%] md:ml-auto p-6 sm:p-9 lg:p-12 pt-44 md:pt-10">
            <WordRevealHeading
              text={t.bannerTitle}
              className="text-2xl sm:text-3xl font-extrabold tracking-tight text-slate-900 leading-tight"
            />
            <p className="text-sm text-slate-700 mt-2.5 max-w-sm leading-relaxed">
              {t.bannerDesc}
            </p>
            <button
              type="button"
              onClick={() => {
                onCategoryChange('fresh-vegetables');
                scrollToSection('trending');
              }}
              className="mt-5 group inline-flex items-center gap-3 rounded-full bg-[#0D4D31] hover:bg-[#083822] text-white pl-5 pr-2 py-2 text-xs sm:text-sm font-semibold shadow-md transition-colors"
            >
              <span>{t.shopFreshProduce}</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#0D4D31] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <i className="ri-arrow-right-s-line text-lg leading-none" aria-hidden="true" />
              </span>
            </button>
          </div>
        </motion.div>

        {/* 3-Card Promo Bento Row matching reference */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {/* Card 1: Teal-Emerald 20% Off */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35 }}
            className="relative rounded-[24px] overflow-hidden bg-gradient-to-br from-[#0F6349] via-[#277D63] to-[#74B59E] text-white p-6 min-h-[340px] flex flex-col justify-between shadow-sm"
          >
            <div>
              <h3 className="text-xl sm:text-[22px] font-bold leading-snug max-w-[240px]">
                {t.promo1Title}
              </h3>
            </div>

            <div className="relative mx-auto w-40 h-40 my-3 rounded-2xl bg-white shadow-md p-2 flex items-center justify-center overflow-hidden">
              <Image
                src={vegetablesBasketImg}
                alt="Fresh Produce Bundle 20% Off"
                fill
                sizes="160px"
                className="object-contain p-2"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex items-end justify-between gap-3">
              <p className="text-xs text-white/90 leading-relaxed max-w-[220px]">
                {t.promo1Desc}
              </p>
              <button
                type="button"
                onClick={() => onApplyPromoCode('FRESH20')}
                aria-label="Apply 20% off promo code FRESH20"
                className="w-10 h-10 rounded-full bg-[#0A1612] text-white hover:bg-white hover:text-[#0A1612] flex items-center justify-center shrink-0 transition-colors"
              >
                <i className="ri-arrow-right-s-line text-xl" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Card 2: Crimson Free Delivery Over $50 */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.06 }}
            className="relative rounded-[24px] overflow-hidden bg-gradient-to-b from-[#CF3652] via-[#DC566D] to-[#F3B0B8] text-white p-6 min-h-[340px] flex flex-col justify-between shadow-sm"
          >
            <div>
              <h3 className="text-xl sm:text-[22px] font-bold leading-snug max-w-[230px]">
                {t.promo2Title}
              </h3>
            </div>

            <div className="relative mx-auto w-44 h-44 my-2 rounded-2xl overflow-hidden shadow-inner">
              <Image
                src={promoDeliveryImg}
                alt="Free Delivery on Orders Over $50"
                fill
                sizes="180px"
                className="object-cover object-top"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex items-end justify-between gap-3 text-slate-900">
              <p className="text-xs font-medium text-slate-900/90 leading-relaxed max-w-[230px]">
                {t.promo2Desc}
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('trending')}
                aria-label="Shop groceries for free delivery over $50"
                className="w-10 h-10 rounded-full bg-[#0A1612] text-white hover:bg-[#0D5B36] flex items-center justify-center shrink-0 transition-colors"
              >
                <i className="ri-arrow-right-s-line text-xl" aria-hidden="true" />
              </button>
            </div>
          </motion.div>

          {/* Card 3: Warm Yellow Family Groceries */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            whileHover={{ y: -4 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.35, delay: 0.12 }}
            className="relative rounded-[24px] overflow-hidden bg-gradient-to-b from-[#FCE142] via-[#FDEC76] to-[#FEF7CC] text-slate-900 p-6 min-h-[340px] flex flex-col justify-between shadow-sm"
          >
            <div>
              <h3 className="text-xl sm:text-[22px] font-bold leading-snug max-w-[250px]">
                {t.promo3Title}
              </h3>
            </div>

            <div className="relative mx-auto w-44 h-44 my-2 rounded-[36%_64%_55%_45%/48%_42%_58%_52%] overflow-hidden border-4 border-white/60 shadow-sm">
              <Image
                src={promoFamilyImg}
                alt="Fresh groceries for your family"
                fill
                sizes="180px"
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="flex items-end justify-between gap-3">
              <p className="text-xs font-medium text-slate-800 leading-relaxed max-w-[220px]">
                {t.promo3Desc}
              </p>
              <button
                type="button"
                onClick={() => scrollToSection('popular')}
                aria-label="Explore family grocery essentials"
                className="w-10 h-10 rounded-full bg-[#0A1612] text-white hover:bg-[#0D5B36] flex items-center justify-center shrink-0 transition-colors"
              >
                <i className="ri-arrow-right-s-line text-xl" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trending Items with Filter Tabs */}
      <section
        id="trending"
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="flex items-center justify-between gap-4 mb-4">
          <WordRevealHeading
            text={t.trendingItems}
            className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900"
          />
          <button
            type="button"
            onClick={() => setExpandTrending((v) => !v)}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0D5B36] transition-colors whitespace-nowrap"
          >
            <span>{expandTrending ? t.showLess : t.showAll}</span>
            <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
          </button>
        </div>

        {/* Category & Sale Filter Controls */}
        <div className="flex flex-wrap items-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => onCategoryChange('all')}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
              activeCategory === 'all' && !onlySale
                ? 'bg-[#0D5B36] text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0D5B36]'
            }`}
          >
            {t.allTab}
          </button>

          {CATEGORIES.map((cat) => (
            <button
              key={cat.slug}
              type="button"
              onClick={() => onCategoryChange(cat.slug)}
              className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap ${
                activeCategory === cat.slug
                  ? 'bg-[#0D5B36] text-white shadow-sm'
                  : 'bg-white text-slate-700 border border-slate-200 hover:border-[#0D5B36]'
              }`}
            >
              {language === 'en' ? cat.name : cat.nameId}
            </button>
          ))}

          <button
            type="button"
            onClick={() => onToggleSale(!onlySale)}
            className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors whitespace-nowrap inline-flex items-center gap-1 ${
              onlySale
                ? 'bg-[#D4445B] text-white shadow-sm'
                : 'bg-white text-slate-700 border border-slate-200 hover:border-[#D4445B]'
            }`}
          >
            <i className="ri-price-tag-3-line text-xs" aria-hidden="true" />
            <span>{t.navSale}</span>
          </button>

          {hasActiveFilter && (
            <button
              type="button"
              onClick={onClearFilters}
              className="px-3 py-1.5 text-xs font-semibold text-slate-500 hover:text-slate-900 underline underline-offset-2"
            >
              {t.clearFilter}
            </button>
          )}
        </div>

        {visibleTrending.length === 0 ? (
          <div className="rounded-2xl bg-white border border-slate-200 p-10 text-center">
            <i className="ri-search-eye-line text-3xl text-slate-400" aria-hidden="true" />
            <p className="text-base font-semibold text-slate-900 mt-2">
              No matching groceries found
            </p>
            <p className="text-sm text-slate-500 mt-1">
              Try a different keyword or reset active filters to view all items.
            </p>
            <button
              type="button"
              onClick={onClearFilters}
              className="mt-4 rounded-full bg-[#0D5B36] text-white px-5 py-2 text-xs font-semibold hover:bg-[#094729] transition-colors"
            >
              {t.clearFilter}
            </button>
          </div>
        ) : (
          <div
            data-testid="trending-product-grid"
            className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3.5 sm:gap-5"
          >
            {visibleTrending.map((product, idx) => (
              <ProductCard
                key={product.id}
                product={product}
                language={language}
                isWishlisted={wishlistIds.includes(product.id)}
                onToggleWishlist={onToggleWishlist}
                onAddToCart={onAddToCart}
                onQuickView={onQuickView}
                index={idx}
              />
            ))}
          </div>
        )}
      </section>

      {/* Popular Products */}
      <section
        id="popular"
        className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8"
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <WordRevealHeading
            text={t.popularProducts}
            className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900"
          />
          <button
            type="button"
            onClick={() => setExpandPopular((v) => !v)}
            className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-slate-700 hover:text-[#0D5B36] transition-colors whitespace-nowrap"
          >
            <span>{expandPopular ? t.showLess : t.showAll}</span>
            <i className="ri-arrow-right-s-line text-base" aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-3.5 sm:gap-5">
          {visiblePopular.map((product, idx) => (
            <ProductCard
              key={product.id}
              product={product}
              language={language}
              isWishlisted={wishlistIds.includes(product.id)}
              onToggleWishlist={onToggleWishlist}
              onAddToCart={onAddToCart}
              onQuickView={onQuickView}
              index={idx}
            />
          ))}
        </div>
      </section>
    </>
  );
}
