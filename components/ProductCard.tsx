'use client';

import React, { useState } from 'react';
import { motion } from 'motion/react';
import {
  TRANSLATIONS,
  type LanguageCode,
  type Product,
} from '@/lib/store-data';
import ProductVisual from './ProductVisual';

interface ProductCardProps {
  product: Product;
  language: LanguageCode;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToCart: (product: Product) => void;
  onQuickView: (product: Product) => void;
  index?: number;
}

export default function ProductCard({
  product,
  language,
  isWishlisted,
  onToggleWishlist,
  onAddToCart,
  onQuickView,
  index = 0,
}: ProductCardProps) {
  const t = TRANSLATIONS[language];
  const [justAdded, setJustAdded] = useState(false);

  const title = language === 'en' ? product.name : product.nameId;
  const supplier = language === 'en' ? product.supplier : product.supplierId;
  const unit = language === 'en' ? product.unit : product.unitId;

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    window.setTimeout(() => setJustAdded(false), 1100);
  };

  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.35, delay: Math.min(index * 0.04, 0.24) }}
      className="group relative bg-white rounded-2xl p-4 border border-slate-100 shadow-[0_4px_18px_rgba(15,23,42,0.03)] hover:shadow-[0_12px_28px_rgba(15,23,42,0.08)] transition-shadow flex flex-col justify-between"
    >
      {/* Top Row: Optional Sale Indicator + Wishlist Button */}
      <div className="flex items-center justify-between min-h-[26px] mb-1">
        {product.isOnSale && product.originalPrice ? (
          <span className="text-[11px] font-semibold text-[#D4445B] tracking-tight">
            {Math.round(
              ((product.originalPrice - product.price) / product.originalPrice) *
                100
            )}
            % off
          </span>
        ) : (
          <span />
        )}

        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={`${isWishlisted ? 'Remove' : 'Save'} ${title} ${
            isWishlisted ? 'from' : 'to'
          } wishlist`}
          className={`w-8 h-8 rounded-full flex items-center justify-center transition-colors ${
            isWishlisted
              ? 'bg-rose-50 text-rose-500'
              : 'text-slate-400 hover:text-rose-500 hover:bg-slate-50'
          }`}
        >
          <i
            className={isWishlisted ? 'ri-heart-fill text-base' : 'ri-heart-line text-base'}
            aria-hidden="true"
          />
        </button>
      </div>

      {/* Product Visual (opens Quick View) */}
      <button
        type="button"
        onClick={() => onQuickView(product)}
        aria-label={`View details for ${title}`}
        className="w-full flex flex-col items-center text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5B36] rounded-xl pb-2"
      >
        <div className="w-32 h-28 sm:w-36 sm:h-32 mb-2.5 flex items-center justify-center transition-transform duration-300 group-hover:scale-105">
          <ProductVisual visual={product.visual} alt={title} className="w-full h-full" />
        </div>

        <h3 className="text-[15px] font-bold text-slate-900 leading-snug line-clamp-1">
          {title}
        </h3>
        <p className="text-xs text-slate-400 mt-0.5">{supplier}</p>

        <div className="flex items-baseline justify-center gap-1 mt-2.5 tabular-nums">
          <span className="text-base font-extrabold text-slate-900">
            ${product.price.toFixed(2)}
          </span>
          <span className="text-xs text-slate-500 whitespace-nowrap">
            / {unit}
          </span>
          {product.originalPrice && (
            <span className="text-xs text-slate-400 line-through ml-1">
              ${product.originalPrice.toFixed(2)}
            </span>
          )}
        </div>
      </button>

      {/* Add to Cart Button */}
      <button
        type="button"
        onClick={handleAdd}
        aria-label={`${t.addToCart} ${title}`}
        className={`mt-3 w-full rounded-xl py-2.5 px-3 text-xs font-semibold flex items-center justify-center gap-1.5 transition-colors ${
          justAdded
            ? 'bg-[#0D5B36] text-white'
            : 'bg-[#F3F5F7] text-slate-800 hover:bg-[#0D5B36] hover:text-white'
        }`}
      >
        <i
          className={justAdded ? 'ri-check-line text-sm' : 'ri-add-line text-sm'}
          aria-hidden="true"
        />
        <span>{justAdded ? t.added : t.addToCart}</span>
      </button>
    </motion.article>
  );
}
