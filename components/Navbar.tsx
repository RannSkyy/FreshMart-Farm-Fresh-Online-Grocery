'use client';

import React, { useEffect, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  CATEGORIES,
  TRANSLATIONS,
  type CategorySlug,
  type LanguageCode,
} from '@/lib/store-data';
import { useSmoothScroll } from './LenisProvider';

interface NavbarProps {
  language: LanguageCode;
  onLanguageChange: (lang: LanguageCode) => void;
  searchQuery: string;
  onSearchChange: (value: string) => void;
  wishlistCount: number;
  cartCount: number;
  onOpenWishlist: () => void;
  onOpenCart: () => void;
  onSelectCategory: (slug: CategorySlug) => void;
  onSelectSaleFilter: () => void;
  onSelectPolicyTab: (tab: 'faq' | 'policy') => void;
  onOpenOrdersModal: () => void;
}

export default function Navbar({
  language,
  onLanguageChange,
  searchQuery,
  onSearchChange,
  wishlistCount,
  cartCount,
  onOpenWishlist,
  onOpenCart,
  onSelectCategory,
  onSelectSaleFilter,
  onSelectPolicyTab,
  onOpenOrdersModal,
}: NavbarProps) {
  const t = TRANSLATIONS[language];
  const { scrollToSection, scrollToTop } = useSmoothScroll();

  const [langOpen, setLangOpen] = useState(false);
  const [catOpen, setCatOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const handleOutside = (e: MouseEvent) => {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setLangOpen(false);
        setCatOpen(false);
        setProfileOpen(false);
      }
    };
    document.addEventListener('mousedown', handleOutside);
    return () => document.removeEventListener('mousedown', handleOutside);
  }, []);

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToSection('trending', -110);
  };

  const navigateAndClose = (fn: () => void) => {
    setCatOpen(false);
    setLangOpen(false);
    setProfileOpen(false);
    setMobileMenuOpen(false);
    fn();
  };

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b border-slate-100"
    >
      {/* Top Utility Row */}
      <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3 sm:gap-5">
        {/* Left: Language + Search */}
        <div className="flex items-center gap-2.5 flex-1 min-w-0 max-w-[440px]">
          <div className="relative shrink-0">
            <button
              type="button"
              onClick={() => {
                setLangOpen((o) => !o);
                setCatOpen(false);
                setProfileOpen(false);
              }}
              aria-expanded={langOpen}
              aria-label="Select language"
              className="flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-2.5 py-1.5 text-xs font-semibold text-slate-800 hover:border-slate-300 transition-colors whitespace-nowrap"
            >
              <span
                className="w-4 h-4 rounded-full inline-flex items-center justify-center text-[10px] font-bold bg-[#0D5B36] text-white"
                aria-hidden="true"
              >
                {language === 'en' ? 'EN' : 'ID'}
              </span>
              <span className="hidden sm:inline">
                {language === 'en' ? 'En' : 'Id'}
              </span>
              <i className="ri-arrow-down-s-line text-sm text-slate-500" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {langOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute left-0 mt-2 w-36 rounded-2xl bg-white border border-slate-200 shadow-lg py-1.5 z-50"
                >
                  <button
                    type="button"
                    onClick={() => {
                      onLanguageChange('en');
                      setLangOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between hover:bg-slate-50 ${
                      language === 'en' ? 'text-[#0D5B36] font-semibold' : 'text-slate-700'
                    }`}
                  >
                    <span>English (En)</span>
                    {language === 'en' && <i className="ri-check-line" aria-hidden="true" />}
                  </button>
                  <button
                    type="button"
                    onClick={() => {
                      onLanguageChange('id');
                      setLangOpen(false);
                    }}
                    className={`w-full px-3.5 py-2 text-left text-xs font-medium flex items-center justify-between hover:bg-slate-50 ${
                      language === 'id' ? 'text-[#0D5B36] font-semibold' : 'text-slate-700'
                    }`}
                  >
                    <span>Indonesia (Id)</span>
                    {language === 'id' && <i className="ri-check-line" aria-hidden="true" />}
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Search Bar */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden md:flex items-center flex-1 min-w-[180px] rounded-full border border-slate-200 bg-[#F9FAFB] px-3.5 py-1.5 focus-within:border-[#0D5B36] focus-within:bg-white transition-colors"
          >
            <i className="ri-search-line text-slate-400 text-sm mr-2" aria-hidden="true" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder={t.searchPlaceholder}
              aria-label={t.searchPlaceholder}
              className="w-full bg-transparent text-xs sm:text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchChange('')}
                aria-label="Clear search"
                className="text-slate-400 hover:text-slate-700 ml-1"
              >
                <i className="ri-close-line text-sm" aria-hidden="true" />
              </button>
            )}
          </form>
        </div>

        {/* Center: Brand Wordmark */}
        <button
          type="button"
          onClick={() => navigateAndClose(scrollToTop)}
          className="text-xl sm:text-2xl font-extrabold tracking-tight whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0D5B36] rounded-lg px-1"
          aria-label="FreshMart Home"
        >
          <span className="text-[#168A4A]">Fresh</span>
          <span className="text-[#EF5B25]">Mart</span>
        </button>

        {/* Right: Wishlist, Cart, Profile, Mobile Trigger */}
        <div className="flex items-center justify-end gap-2 sm:gap-4 flex-1">
          <button
            type="button"
            onClick={onOpenWishlist}
            aria-label={`${t.wishlist} (${wishlistCount})`}
            className="relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            <span className="relative inline-flex">
              <i className="ri-heart-line text-lg text-slate-800" aria-hidden="true" />
              <span
                data-testid="wishlist-count"
                className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#0D5B36] text-white text-[10px] font-bold flex items-center justify-center tabular-nums"
              >
                {wishlistCount}
              </span>
            </span>
            <span className="hidden sm:inline">{t.wishlist}</span>
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`${t.cart} (${cartCount})`}
            className="relative inline-flex items-center gap-1.5 rounded-full px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-slate-100 transition-colors whitespace-nowrap"
          >
            <span className="relative inline-flex">
              <i className="ri-shopping-bag-3-line text-lg text-slate-800" aria-hidden="true" />
              <span
                data-testid="cart-count"
                className="absolute -top-1.5 -right-2 min-w-[16px] h-[16px] px-1 rounded-full bg-[#0D5B36] text-white text-[10px] font-bold flex items-center justify-center tabular-nums"
              >
                {cartCount}
              </span>
            </span>
            <span className="hidden sm:inline">{t.cart}</span>
          </button>

          {/* Profile Dropdown */}
          <div className="relative hidden sm:block">
            <button
              type="button"
              onClick={() => {
                setProfileOpen((o) => !o);
                setCatOpen(false);
                setLangOpen(false);
              }}
              aria-expanded={profileOpen}
              aria-label="Customer account menu"
              className="inline-flex items-center gap-1.5 rounded-full p-1 pr-2 hover:bg-slate-100 transition-colors"
            >
              <span className="w-8 h-8 rounded-full bg-gradient-to-br from-[#0D5B36] to-[#23945B] text-white text-xs font-bold flex items-center justify-center shadow-sm">
                AM
              </span>
              <i className="ri-arrow-down-s-line text-sm text-slate-600" aria-hidden="true" />
            </button>

            <AnimatePresence>
              {profileOpen && (
                <motion.div
                  initial={{ opacity: 0, y: 6 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 6 }}
                  transition={{ duration: 0.15 }}
                  className="absolute right-0 mt-2 w-52 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-50"
                >
                  <div className="px-4 py-2 border-b border-slate-100">
                    <p className="text-xs font-bold text-slate-900">Aulia Marissa</p>
                    <p className="text-[11px] text-slate-500">FreshMart Member</p>
                  </div>
                  <button
                    type="button"
                    onClick={() => navigateAndClose(onOpenOrdersModal)}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <i className="ri-file-list-3-line text-sm text-[#0D5B36]" aria-hidden="true" />
                    <span>Orders &amp; Delivery Pass</span>
                  </button>
                  <button
                    type="button"
                    onClick={() => navigateAndClose(onOpenWishlist)}
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <i className="ri-heart-line text-sm text-[#0D5B36]" aria-hidden="true" />
                    <span>Saved Items ({wishlistCount})</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigateAndClose(() => scrollToSection('contact-support'))
                    }
                    className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center gap-2"
                  >
                    <i className="ri-customer-service-2-line text-sm text-[#0D5B36]" aria-hidden="true" />
                    <span>{t.navHelp}</span>
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Mobile Hamburger Button */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((o) => !o)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="lg:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-slate-200 text-slate-800 hover:bg-slate-100 transition-colors"
          >
            <i
              className={mobileMenuOpen ? 'ri-close-line text-xl' : 'ri-menu-3-line text-xl'}
              aria-hidden="true"
            />
          </button>
        </div>
      </div>

      {/* Secondary Floating Nav Pill Row (Desktop, faithful to reference) */}
      <nav
        aria-label="Primary Store Navigation"
        className="hidden lg:block bg-[#F6F7F8]/80 border-t border-slate-100/70"
      >
        <div className="max-w-[1360px] mx-auto px-8 py-2.5 flex items-center justify-between gap-6">
          {/* Left Floating Nav Pill */}
          <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200/70 shadow-[0_2px_10px_rgba(15,23,42,0.03)] px-3 py-1">
            <button
              type="button"
              onClick={() => navigateAndClose(() => scrollToSection('fresh-picks'))}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-[#0D5B36] hover:bg-emerald-50/70 transition-colors whitespace-nowrap"
            >
              {t.navShop}
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => {
                  setCatOpen((o) => !o);
                  setLangOpen(false);
                  setProfileOpen(false);
                }}
                aria-expanded={catOpen}
                className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-[#0D5B36] hover:bg-emerald-50/70 transition-colors inline-flex items-center gap-1 whitespace-nowrap"
              >
                <span>{t.navCategories}</span>
                <i
                  className={`ri-arrow-down-s-line text-sm transition-transform ${
                    catOpen ? 'rotate-180' : ''
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence>
                {catOpen && (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.16 }}
                    className="absolute left-0 mt-2.5 w-56 rounded-2xl bg-white border border-slate-200 shadow-xl py-2 z-50"
                  >
                    <button
                      type="button"
                      onClick={() =>
                        navigateAndClose(() => {
                          onSelectCategory('all');
                          scrollToSection('trending');
                        })
                      }
                      className="w-full px-4 py-2 text-left text-xs font-semibold text-[#0D5B36] hover:bg-emerald-50/60"
                    >
                      {t.allTab} ({CATEGORIES.length} Categories)
                    </button>
                    {CATEGORIES.map((cat) => (
                      <button
                        key={cat.slug}
                        type="button"
                        onClick={() =>
                          navigateAndClose(() => {
                            onSelectCategory(cat.slug);
                            scrollToSection('trending');
                          })
                        }
                        className="w-full px-4 py-2 text-left text-xs font-medium text-slate-700 hover:bg-slate-50 flex items-center justify-between"
                      >
                        <span>{language === 'en' ? cat.name : cat.nameId}</span>
                        <span className="text-[11px] text-slate-400">
                          {language === 'en'
                            ? cat.productCountLabel
                            : cat.productCountLabelId}
                        </span>
                      </button>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            <button
              type="button"
              onClick={() =>
                navigateAndClose(() => {
                  onSelectSaleFilter();
                  scrollToSection('trending');
                })
              }
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-[#0D5B36] hover:bg-emerald-50/70 transition-colors whitespace-nowrap"
            >
              {t.navSale}
            </button>

            <button
              type="button"
              onClick={() => navigateAndClose(() => scrollToSection('about-section'))}
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-[#0D5B36] hover:bg-emerald-50/70 transition-colors whitespace-nowrap"
            >
              {t.navAbout}
            </button>
          </div>

          {/* Right Floating Info Pill */}
          <div className="inline-flex items-center gap-1 rounded-full bg-white border border-slate-200/70 shadow-[0_2px_10px_rgba(15,23,42,0.03)] px-3 py-1">
            <button
              type="button"
              onClick={() =>
                navigateAndClose(() => {
                  onSelectPolicyTab('policy');
                  scrollToSection('policy-faq');
                })
              }
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-[#0D5B36] hover:bg-emerald-50/70 transition-colors whitespace-nowrap"
            >
              {t.navPolicy}
            </button>

            <button
              type="button"
              onClick={() =>
                navigateAndClose(() => {
                  onSelectPolicyTab('faq');
                  scrollToSection('policy-faq');
                })
              }
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-700 hover:text-[#0D5B36] hover:bg-emerald-50/70 transition-colors whitespace-nowrap"
            >
              {t.navFaqs}
            </button>

            <button
              type="button"
              onClick={() =>
                navigateAndClose(() => scrollToSection('contact-support'))
              }
              className="px-3.5 py-1.5 rounded-full text-xs font-semibold text-slate-800 hover:text-[#0D5B36] hover:bg-emerald-50/70 transition-colors inline-flex items-center gap-1.5 whitespace-nowrap"
            >
              <i className="ri-customer-service-2-fill text-sm text-[#0D5B36]" aria-hidden="true" />
              <span>{t.navHelp}</span>
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Drawer Navigation */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.22 }}
            className="lg:hidden overflow-hidden border-t border-slate-100 bg-white"
          >
            <div className="px-4 py-4 space-y-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  navigateAndClose(() => scrollToSection('trending', -90));
                }}
                className="flex items-center rounded-full border border-slate-200 bg-[#F9FAFB] px-3.5 py-2"
              >
                <i className="ri-search-line text-slate-400 text-sm mr-2" aria-hidden="true" />
                <input
                  type="search"
                  value={searchQuery}
                  onChange={(e) => onSearchChange(e.target.value)}
                  placeholder={t.searchPlaceholder}
                  aria-label={t.searchPlaceholder}
                  className="w-full bg-transparent text-sm text-slate-800 placeholder:text-slate-400 focus:outline-none"
                />
              </form>

              <div className="grid grid-cols-2 gap-2">
                <button
                  type="button"
                  onClick={() =>
                    navigateAndClose(() => scrollToSection('fresh-picks', -80))
                  }
                  className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-emerald-50"
                >
                  {t.navShop}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateAndClose(() => scrollToSection('categories', -80))
                  }
                  className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-emerald-50"
                >
                  {t.navCategories}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateAndClose(() => {
                      onSelectSaleFilter();
                      scrollToSection('trending', -80);
                    })
                  }
                  className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-emerald-50"
                >
                  {t.navSale}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateAndClose(() => scrollToSection('about-section', -80))
                  }
                  className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-emerald-50"
                >
                  {t.navAbout}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateAndClose(() => {
                      onSelectPolicyTab('policy');
                      scrollToSection('policy-faq', -80);
                    })
                  }
                  className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-emerald-50"
                >
                  {t.navPolicy}
                </button>
                <button
                  type="button"
                  onClick={() =>
                    navigateAndClose(() => {
                      onSelectPolicyTab('faq');
                      scrollToSection('policy-faq', -80);
                    })
                  }
                  className="rounded-xl bg-slate-50 px-3.5 py-2.5 text-left text-sm font-semibold text-slate-800 hover:bg-emerald-50"
                >
                  {t.navFaqs}
                </button>
              </div>

              <div className="flex items-center gap-2 pt-1">
                <button
                  type="button"
                  onClick={() =>
                    navigateAndClose(() => scrollToSection('contact-support', -80))
                  }
                  className="flex-1 rounded-xl bg-[#0D5B36] text-white px-4 py-2.5 text-sm font-semibold flex items-center justify-center gap-2"
                >
                  <i className="ri-customer-service-2-line" aria-hidden="true" />
                  <span>{t.navHelp}</span>
                </button>
                <button
                  type="button"
                  onClick={() => navigateAndClose(onOpenOrdersModal)}
                  className="rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm font-semibold text-slate-800"
                >
                  Orders
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
