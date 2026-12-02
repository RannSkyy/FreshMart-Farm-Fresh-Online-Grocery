'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  FAQS,
  TRANSLATIONS,
  type LanguageCode,
} from '@/lib/store-data';
import {
  generateReferenceId,
  validateContactForm,
} from '@/lib/store-logic';
import WordRevealHeading from './WordRevealHeading';

interface AboutPolicyFaqContactProps {
  language: LanguageCode;
  activePolicyTab: 'faq' | 'policy';
  onPolicyTabChange: (tab: 'faq' | 'policy') => void;
}

export default function AboutPolicyFaqContact({
  language,
  activePolicyTab,
  onPolicyTabChange,
}: AboutPolicyFaqContactProps) {
  const t = TRANSLATIONS[language];
  const [openFaqId, setOpenFaqId] = useState<string>(FAQS[0].id);

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [topic, setTopic] = useState('Delivery Inquiry');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submittedTicket, setSubmittedTicket] = useState<{
    ticketId: string;
    name: string;
  } | null>(null);

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validation = validateContactForm({ name, email, topic, message });
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    const ticketId = generateReferenceId('TKT');
    setSubmittedTicket({ ticketId, name: name.trim() });
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <div className="max-w-[1360px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-12">
      {/* About FreshMart */}
      <section
        id="about-section"
        className="rounded-[28px] bg-white border border-slate-100 shadow-[0_4px_24px_rgba(15,23,42,0.03)] p-6 sm:p-10"
      >
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          <div className="lg:col-span-5 space-y-3">
            <p className="text-xs font-bold uppercase tracking-wider text-[#0D5B36]">
              {t.navAbout} FreshMart
            </p>
            <WordRevealHeading
              text={t.aboutTitle}
              className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 leading-tight"
            />
            <p className="text-sm text-slate-600 leading-relaxed pt-1">
              {language === 'en'
                ? 'We partner directly with over 120 regional family farms, artisan bakers, and sustainable coastal fisheries so produce reaches your kitchen within hours of harvest.'
                : 'Kami bermitra langsung dengan lebih dari 120 petani keluarga lokal, pembuat roti artisan, dan nelayan berkelanjutan agar bahan segar tiba beberapa jam setelah panen.'}
            </p>
          </div>

          <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-3 gap-4">
            {[
              {
                icon: 'ri-plant-line',
                title: language === 'en' ? '01. Morning Harvest' : '01. Panen Pagi',
                desc:
                  language === 'en'
                    ? 'Picked at dawn and inspected for peak crispness before dispatch.'
                    : 'Dipetik saat subuh dan disortir ketat sebelum pengiriman.',
              },
              {
                icon: 'ri-temp-cold-line',
                title: language === 'en' ? '02. Chilled Transit' : '02. Rantai Dingin',
                desc:
                  language === 'en'
                    ? 'Insulated delivery crates keep dairy, meat, and greens fresh.'
                    : 'Kotak pendingin menjaga suhu ideal untuk susu, daging, dan sayur.',
              },
              {
                icon: 'ri-shield-check-line',
                title: language === 'en' ? '03. Fresh Promise' : '03. Jaminan Segar',
                desc:
                  language === 'en'
                    ? 'Instant replacement or refund if anything falls short.'
                    : 'Penggantian cepat atau pengembalian dana penuh jika tidak segar.',
              },
            ].map((pillar, idx) => (
              <motion.div
                key={pillar.title}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                whileHover={{ y: -3 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="rounded-2xl bg-[#F7FAF8] border border-emerald-100/70 p-5"
              >
                <span className="w-10 h-10 rounded-xl bg-[#0D5B36] text-white flex items-center justify-center mb-3.5">
                  <i className={`${pillar.icon} text-lg`} aria-hidden="true" />
                </span>
                <h3 className="text-sm font-bold text-slate-900">{pillar.title}</h3>
                <p className="text-xs text-slate-600 leading-relaxed mt-1.5">
                  {pillar.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Policy & FAQ's + Help & Support Contact Form */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left: Policy & FAQ's */}
        <section
          id="policy-faq"
          className="lg:col-span-6 rounded-[28px] bg-white border border-slate-100 shadow-[0_4px_24px_rgba(15,23,42,0.03)] p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-6">
            <WordRevealHeading
              text={t.policyFaqTitle}
              className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
            />

            <div className="inline-flex rounded-full bg-[#F3F5F7] p-1 self-start shrink-0">
              <button
                type="button"
                onClick={() => onPolicyTabChange('faq')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activePolicyTab === 'faq'
                    ? 'bg-[#0D5B36] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.navFaqs}
              </button>
              <button
                type="button"
                onClick={() => onPolicyTabChange('policy')}
                className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activePolicyTab === 'policy'
                    ? 'bg-[#0D5B36] text-white shadow-sm'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {t.navPolicy}
              </button>
            </div>
          </div>

          {activePolicyTab === 'faq' ? (
            <div className="space-y-3">
              {FAQS.map((item) => {
                const isOpen = openFaqId === item.id;
                return (
                  <div
                    key={item.id}
                    className="rounded-2xl border border-slate-200/80 bg-[#FAFBFB] overflow-hidden"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaqId(isOpen ? '' : item.id)}
                      aria-expanded={isOpen}
                      className="w-full px-4 py-3.5 text-left flex items-center justify-between gap-3 text-sm font-semibold text-slate-900 hover:bg-slate-50 transition-colors"
                    >
                      <span>{language === 'en' ? item.question : item.questionId}</span>
                      <i
                        className={`ri-arrow-down-s-line text-lg text-slate-500 transition-transform shrink-0 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.2 }}
                          className="overflow-hidden"
                        >
                          <p className="px-4 pb-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
                            {language === 'en' ? item.answer : item.answerId}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="space-y-4 text-xs sm:text-sm text-slate-600 leading-relaxed">
              <div className="rounded-2xl bg-[#FAFBFB] border border-slate-200/80 p-4">
                <h3 className="font-bold text-slate-900 mb-1">
                  Same-Day Delivery &amp; Free Shipping Policy
                </h3>
                <p>
                  Orders totaling $50 or more after promo discounts qualify automatically
                  for $0 delivery. Standard orders under $50 carry a flat $4.99 cold-chain
                  courier fee.
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAFBFB] border border-slate-200/80 p-4">
                <h3 className="font-bold text-slate-900 mb-1">
                  24-Hour Freshness &amp; Refund Guarantee
                </h3>
                <p>
                  If any item arrives bruised, warm, or below your expectations, contact our
                  support desk within 24 hours with your order number for a no-hassle
                  replacement or instant refund.
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAFBFB] border border-slate-200/80 p-4">
                <h3 className="font-bold text-slate-900 mb-1">
                  Privacy &amp; Cash on Delivery Verification
                </h3>
                <p>
                  Delivery details are used strictly for order dispatch and courier
                  coordination. Cash on Delivery (COD) is available across all local metro
                  postcodes.
                </p>
              </div>
            </div>
          )}
        </section>

        {/* Right: Help & Support Contact Form */}
        <section
          id="contact-support"
          className="lg:col-span-6 rounded-[28px] bg-white border border-slate-100 shadow-[0_4px_24px_rgba(15,23,42,0.03)] p-6 sm:p-8"
        >
          <div className="mb-5">
            <WordRevealHeading
              text={t.contactTitle}
              className="text-xl sm:text-2xl font-bold tracking-tight text-slate-900"
            />
            <p className="text-xs sm:text-sm text-slate-600 mt-1.5 leading-relaxed">
              {t.contactSubtitle}
            </p>
          </div>

          {submittedTicket ? (
            <motion.div
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              className="rounded-2xl bg-emerald-50 border border-emerald-200 p-6 text-center space-y-3"
            >
              <span className="w-12 h-12 rounded-full bg-[#0D5B36] text-white inline-flex items-center justify-center">
                <i className="ri-check-line text-2xl" aria-hidden="true" />
              </span>
              <h3 className="text-base font-bold text-slate-900">
                Support Request Received ({submittedTicket.ticketId})
              </h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Thank you, {submittedTicket.name}. Our FreshMart support specialist will
                reply to your email shortly.
              </p>
              <button
                type="button"
                onClick={() => setSubmittedTicket(null)}
                className="rounded-full bg-[#0D5B36] text-white px-5 py-2 text-xs font-semibold hover:bg-[#094729] transition-colors"
              >
                Send Another Message
              </button>
            </motion.div>
          ) : (
            <form onSubmit={handleContactSubmit} noValidate className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="e.g. Nadia Kusuma"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-[#FAFBFB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D5B36]/20 ${
                      errors.name ? 'border-rose-500' : 'border-slate-200 focus:border-[#0D5B36]'
                    }`}
                  />
                  {errors.name && (
                    <p className="text-[11px] text-rose-600 mt-1">{errors.name}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 mb-1"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nadia@example.com"
                    className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-[#FAFBFB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D5B36]/20 ${
                      errors.email ? 'border-rose-500' : 'border-slate-200 focus:border-[#0D5B36]'
                    }`}
                  />
                  {errors.email && (
                    <p className="text-[11px] text-rose-600 mt-1">{errors.email}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-topic"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Topic
                </label>
                <select
                  id="contact-topic"
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className="w-full rounded-xl border border-slate-200 px-3.5 py-2.5 text-sm text-slate-900 bg-[#FAFBFB] focus:bg-white focus:outline-none focus:border-[#0D5B36]"
                >
                  <option value="Delivery Inquiry">Delivery Inquiry</option>
                  <option value="Freshness Guarantee Claim">
                    Freshness Guarantee Claim
                  </option>
                  <option value="Bulk / Family Orders">Bulk / Family Orders</option>
                  <option value="Delivery Pass Membership">
                    Delivery Pass Membership
                  </option>
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 mb-1"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={3}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us how we can help with your fresh order..."
                  className={`w-full rounded-xl border px-3.5 py-2.5 text-sm text-slate-900 bg-[#FAFBFB] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#0D5B36]/20 ${
                    errors.message
                      ? 'border-rose-500'
                      : 'border-slate-200 focus:border-[#0D5B36]'
                  }`}
                />
                {errors.message && (
                  <p className="text-[11px] text-rose-600 mt-1">{errors.message}</p>
                )}
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
                <div className="flex items-center gap-4 text-xs text-slate-500">
                  <span className="inline-flex items-center gap-1.5">
                    <i className="ri-mail-line text-[#0D5B36]" aria-hidden="true" />
                    support@freshmart.local
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <i className="ri-time-line text-[#0D5B36]" aria-hidden="true" />
                    07:00 – 21:00
                  </span>
                </div>

                <button
                  type="submit"
                  className="rounded-full bg-[#0D5B36] hover:bg-[#094729] text-white px-6 py-2.5 text-xs sm:text-sm font-semibold shadow-sm transition-colors inline-flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  <span>Send Message</span>
                  <i className="ri-send-plane-2-line text-sm" aria-hidden="true" />
                </button>
              </div>
            </form>
          )}
        </section>
      </div>
    </div>
  );
}
