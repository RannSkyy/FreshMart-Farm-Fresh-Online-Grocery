'use client';

import React from 'react';
import { motion } from 'motion/react';
import {
  CATEGORIES,
  TRANSLATIONS,
  type CategorySlug,
  type LanguageCode,
} from '@/lib/store-data';
import WordRevealHeading from './WordRevealHeading';
import ProductVisual from './ProductVisual';
import { useSmoothScroll } from './LenisProvider';

interface CategoriesSectionProps {
  language: LanguageCode;
  activeCategory: CategorySlug;
  onSelectCategory: (slug: CategorySlug) => void;
}

export default function CategoriesSection({
  language,
  activeCategory,
  onSelectCategory,
}: CategoriesSectionProps) {
  const t = TRANSLATIONS[language];
  const { scrollToSection } = useSmoothScroll();

  return (
    <section
      id="categories"
      className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 pt-8 pb-10"
    >
      <div className="mb-6">
        <WordRevealHeading
          text={t.shopByCategories}
          className="text-2xl sm:text-[28px] font-bold tracking-tight text-slate-900"
        />
      </div>

      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3.5 sm:gap-4">
        {CATEGORIES.map((category, idx) => {
          const isActive = activeCategory === category.slug;
          const visualKey =
            category.visualType === 'bakery'
              ? 'bakery-bread'
              : category.visualType === 'meat-fish'
                ? 'salmon-fish'
                : category.visualType === 'beverages'
                  ? 'citrus-juice'
                  : category.visualType;

          return (
            <motion.button
              key={category.slug}
              type="button"
              onClick={() => {
                onSelectCategory(category.slug);
                scrollToSection('trending');
              }}
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              whileHover={{ y: -4 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.35, delay: idx * 0.05 }}
              className={`group rounded-2xl bg-gradient-to-b ${category.gradientClass} p-4 flex flex-col items-center text-center border transition-all ${
                isActive
                  ? 'border-[#0D5B36] ring-2 ring-[#0D5B36]/15 shadow-md'
                  : 'border-slate-100 shadow-[0_4px_18px_rgba(15,23,42,0.03)] hover:shadow-[0_10px_24px_rgba(15,23,42,0.07)]'
              }`}
            >
              <div className="w-24 h-24 sm:w-28 sm:h-28 mb-3 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
                <ProductVisual
                  visual={visualKey}
                  alt={language === 'en' ? category.name : category.nameId}
                  className="w-full h-full"
                />
              </div>
              <span className="text-sm font-bold text-slate-900 leading-snug">
                {language === 'en' ? category.name : category.nameId}
              </span>
              <span className="text-xs text-slate-500 mt-1 tabular-nums">
                {language === 'en'
                  ? category.productCountLabel
                  : category.productCountLabelId}
              </span>
            </motion.button>
          );
        })}
      </div>
    </section>
  );
}
