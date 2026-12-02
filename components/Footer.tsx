'use client';

import React, { useState } from 'react';
import { TRANSLATIONS, type LanguageCode } from '@/lib/store-data';
import { useSmoothScroll } from './LenisProvider';

interface FooterProps {
  language: LanguageCode;
  onSelectPolicyTab: (tab: 'faq' | 'policy') => void;
  onSelectSaleFilter: () => void;
}

export default function Footer({
  language,
  onSelectPolicyTab,
  onSelectSaleFilter,
}: FooterProps) {
  const t = TRANSLATIONS[language];
  const { scrollToSection, scrollToTop } = useSmoothScroll();
  const [email, setEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);
  const [error, setError] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  return (
    <footer className="bg-white border-t border-slate-200/80 mt-10">
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
          {/* Brand */}
          <div className="md:col-span-4 space-y-3">
            <button
              type="button"
              onClick={scrollToTop}
              className="text-2xl font-extrabold tracking-tight"
            >
              <span className="text-[#168A4A]">Fresh</span>
              <span className="text-[#EF5B25]">Mart</span>
            </button>
            <p className="text-xs sm:text-sm text-slate-600 max-w-xs leading-relaxed">
              {language === 'en'
                ? 'Farm-fresh fruits, vegetables, dairy, bakery, and everyday groceries delivered to your door the same day.'
                : 'Buah, sayuran segar, susu, roti, dan kebutuhan harian diantar langsung ke rumah Anda di hari yang sama.'}
            </p>
          </div>

          {/* Store Links */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Store
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('fresh-picks')}
                  className="hover:text-[#0D5B36] transition-colors"
                >
                  {t.navShop}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('categories')}
                  className="hover:text-[#0D5B36] transition-colors"
                >
                  {t.navCategories}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectSaleFilter();
                    scrollToSection('trending');
                  }}
                  className="hover:text-[#0D5B36] transition-colors"
                >
                  {t.navSale}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('about-section')}
                  className="hover:text-[#0D5B36] transition-colors"
                >
                  {t.navAbout}
                </button>
              </li>
            </ul>
          </div>

          {/* Support Links */}
          <div className="md:col-span-2 space-y-2.5">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Support
            </h4>
            <ul className="space-y-2 text-xs sm:text-sm text-slate-600">
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPolicyTab('policy');
                    scrollToSection('policy-faq');
                  }}
                  className="hover:text-[#0D5B36] transition-colors"
                >
                  {t.navPolicy}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => {
                    onSelectPolicyTab('faq');
                    scrollToSection('policy-faq');
                  }}
                  className="hover:text-[#0D5B36] transition-colors"
                >
                  {t.navFaqs}
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => scrollToSection('contact-support')}
                  className="hover:text-[#0D5B36] transition-colors"
                >
                  {t.navHelp}
                </button>
              </li>
            </ul>
          </div>

          {/* Weekly Harvest Updates */}
          <div className="md:col-span-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-900">
              Weekly Harvest Deals
            </h4>
            <p className="text-xs text-slate-600">
              Get seasonal produce alerts and weekly promo codes.
            </p>
            {subscribed ? (
              <p className="text-xs font-semibold text-[#0D5B36] bg-emerald-50 border border-emerald-200 rounded-xl px-3.5 py-2.5">
                Subscribed! Watch your inbox for weekly FreshMart offers.
              </p>
            ) : (
              <form onSubmit={handleSubscribe} noValidate className="space-y-1.5">
                <div className="flex gap-2">
                  <input
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Enter your email"
                    aria-label="Email for weekly harvest deals"
                    className="flex-1 min-w-0 rounded-full border border-slate-200 bg-[#F9FAFB] px-4 py-2 text-xs sm:text-sm text-slate-800 focus:bg-white focus:outline-none focus:border-[#0D5B36]"
                  />
                  <button
                    type="submit"
                    className="rounded-full bg-[#0D5B36] hover:bg-[#094729] text-white px-4 py-2 text-xs font-semibold whitespace-nowrap transition-colors"
                  >
                    Join
                  </button>
                </div>
                {error && <p className="text-[11px] text-rose-600">{error}</p>}
              </form>
            )}
          </div>
        </div>

        <div className="mt-10 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} FreshMart Grocery Market. All rights reserved.</p>
          <p>Use code FRESH20 for 20% off · Free delivery over $50</p>
        </div>
      </div>
    </footer>
  );
}
