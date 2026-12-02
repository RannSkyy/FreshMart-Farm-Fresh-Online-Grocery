'use client';

import React from 'react';
import Image from 'next/image';
import { motion } from 'motion/react';
import heroGrocerImg from '@/src/assets/images/hero_delivery_grocer_1796222300402.jpg';
import vegetablesBasketImg from '@/src/assets/images/produce_vegetables_basket_1796222301689.jpg';
import {
  FEATURE_HIGHLIGHTS,
  TRANSLATIONS,
  type FeatureHighlight,
  type LanguageCode,
  type Product,
} from '@/lib/store-data';
import { useSmoothScroll } from './LenisProvider';

interface HeroSectionProps {
  language: LanguageCode;
  featuredProduct: Product;
  onQuickViewProduct: (product: Product) => void;
  onAddFeaturedToCart: (product: Product) => void;
  onFeatureAction: (item: FeatureHighlight) => void;
}

export default function HeroSection({
  language,
  featuredProduct,
  onQuickViewProduct,
  onAddFeaturedToCart,
  onFeatureAction,
}: HeroSectionProps) {
  const t = TRANSLATIONS[language];
  const { scrollToSection } = useSmoothScroll();

  return (
    <section className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-3 sm:pt-4 pb-6">
      {/* Main Hero Banner Card */}
      <div className="relative rounded-[28px] sm:rounded-[34px] overflow-hidden bg-gradient-to-r from-[#0F6944] via-[#27815A] to-[#87B99B] min-h-[480px] sm:min-h-[550px] lg:min-h-[590px] shadow-[0_18px_50px_rgba(8,90,52,0.18)] flex flex-col justify-between p-5 sm:p-9 lg:p-11">
        {/* Giant Serif Brand Wordmark + Same-Day Delivery Tag */}
        <div className="relative z-10 flex flex-col items-center pt-1 sm:pt-2">
          <div className="relative inline-block">
            <h1 className="font-display font-bold text-[#85F25D] leading-[0.86] tracking-[-0.03em] text-[clamp(3.6rem,13vw,11rem)] text-center select-none drop-shadow-[0_6px_18px_rgba(0,0,0,0.12)]">
              FreshMart
            </h1>

            {/* Rotated Lime Tag matching reference */}
            <span className="hidden sm:inline-block absolute -top-1 right-1 md:-right-2 rotate-[-12deg] bg-[#9BF96E] text-[#0A4A2B] text-[11px] md:text-xs font-bold px-3 py-1 rounded-full shadow-md whitespace-nowrap">
              {t.heroBadge}
            </span>

            {/* Subtle 4-point botanical accent stars matching reference */}
            <i
              className="ri-sparkling-fill hidden sm:block absolute bottom-2 left-[14%] text-[#85F25D]/85 text-xl"
              aria-hidden="true"
            />
            <i
              className="ri-sparkling-fill hidden sm:block absolute bottom-3 right-[20%] text-[#85F25D]/85 text-lg"
              aria-hidden="true"
            />
          </div>
          <span className="sm:hidden mt-2 inline-block bg-[#9BF96E] text-[#0A4A2B] text-[11px] font-bold px-3 py-1 rounded-full">
            {t.heroBadge}
          </span>
        </div>

        {/* Center Courier Portrait - seamlessly feathered into gradient */}
        <div className="relative lg:absolute lg:inset-x-0 lg:bottom-0 flex justify-center items-end pointer-events-none my-2 lg:my-0 z-20">
          <div className="relative w-[290px] h-[270px] sm:w-[400px] sm:h-[360px] lg:w-[500px] lg:h-[465px]">
            <Image
              src={heroGrocerImg}
              alt="FreshMart delivery courier carrying fresh farm vegetables and groceries"
              fill
              priority
              sizes="(max-width: 640px) 290px, (max-width: 1024px) 400px, 500px"
              className="object-cover object-top [mask-image:radial-gradient(ellipse_52%_52%_at_50%_48%,black_64%,transparent_90%)]"
              referrerPolicy="no-referrer"
            />
          </div>
        </div>

        {/* Bottom Content Row: Left Copy + CTA, Right Featured Product Card */}
        <div className="relative z-30 flex flex-col sm:flex-row sm:items-end justify-between gap-6 mt-auto pt-4 lg:pt-36">
          {/* Bottom-left text + Shop Now pill CTA */}
          <div className="max-w-[330px] space-y-4">
            <p className="text-white/95 text-sm sm:text-[15px] leading-relaxed font-normal drop-shadow-sm">
              {t.heroDesc}
            </p>
            <button
              type="button"
              onClick={() => scrollToSection('fresh-picks')}
              className="group inline-flex items-center gap-3 rounded-full bg-[#09472B] hover:bg-[#063620] text-white pl-5 pr-2 py-2 text-sm font-semibold shadow-lg shadow-black/15 transition-all"
            >
              <span>{t.shopNow}</span>
              <span className="w-7 h-7 rounded-full bg-white text-[#09472B] flex items-center justify-center transition-transform group-hover:translate-x-0.5">
                <i className="ri-arrow-right-s-line text-lg leading-none" aria-hidden="true" />
              </span>
            </button>
          </div>

          {/* Bottom-right Featured Product Card matching reference */}
          <motion.div
            whileHover={{ y: -4 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-2xl p-3.5 shadow-[0_14px_34px_rgba(0,0,0,0.16)] w-full sm:w-[218px] border border-white/80"
          >
            <button
              type="button"
              onClick={() => onQuickViewProduct(featuredProduct)}
              className="w-full text-left group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5B36] rounded-xl"
            >
              <div className="relative w-full h-[112px] rounded-xl bg-white overflow-hidden mb-2.5">
                <Image
                  src={vegetablesBasketImg}
                  alt={
                    language === 'en'
                      ? featuredProduct.name
                      : featuredProduct.nameId
                  }
                  fill
                  sizes="200px"
                  className="object-contain p-1 transition-transform duration-300 group-hover:scale-105"
                  referrerPolicy="no-referrer"
                />
              </div>
              <p className="text-sm font-semibold text-slate-900 truncate">
                {language === 'en'
                  ? featuredProduct.name
                  : featuredProduct.nameId}
              </p>
            </button>
            <div className="flex items-center justify-between mt-1.5">
              <div className="flex items-baseline gap-2 tabular-nums">
                <span className="text-sm font-bold text-slate-900">
                  ${featuredProduct.price.toFixed(2)}
                </span>
                {featuredProduct.originalPrice && (
                  <span className="text-xs text-slate-400 line-through">
                    ${featuredProduct.originalPrice.toFixed(2)}
                  </span>
                )}
              </div>
              <button
                type="button"
                onClick={() => onAddFeaturedToCart(featuredProduct)}
                aria-label={`Add ${featuredProduct.name} to cart`}
                className="w-7 h-7 rounded-full bg-[#EAF4EE] text-[#0D5B36] hover:bg-[#0D5B36] hover:text-white flex items-center justify-center transition-colors"
              >
                <i className="ri-add-line text-base leading-none" aria-hidden="true" />
              </button>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 5 Feature Highlight Cards Overlapping Bottom of Hero */}
      <div className="relative z-30 -mt-5 sm:-mt-8 px-1 sm:px-5">
        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 gap-3 sm:gap-3.5">
          {FEATURE_HIGHLIGHTS.map((item, idx) => (
            <motion.button
              key={item.id}
              type="button"
              onClick={() => onFeatureAction(item)}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -3 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.3, delay: idx * 0.05 }}
              className={`bg-white rounded-2xl px-3.5 py-3.5 shadow-[0_8px_24px_rgba(15,23,42,0.06)] border border-slate-100 flex items-center gap-3 text-left hover:border-emerald-200 transition-colors ${
                idx === 4 ? 'col-span-2 sm:col-span-1' : ''
              }`}
            >
              <span className="w-10 h-10 rounded-xl bg-[#EAF4EE] text-[#0D5B36] flex items-center justify-center shrink-0">
                <i className={`${item.icon} text-lg leading-none`} aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="block text-xs sm:text-[13px] font-bold text-slate-900 truncate">
                  {language === 'en' ? item.title : item.titleId}
                </span>
                <span className="block text-[11px] text-slate-500 truncate mt-0.5">
                  {language === 'en' ? item.subtitle : item.subtitleId}
                </span>
              </span>
            </motion.button>
          ))}
        </div>
      </div>
    </section>
  );
}
