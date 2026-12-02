'use client';

import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { useSmoothScroll } from './LenisProvider';

interface BackToTopButtonProps {
  label: string;
}

export default function BackToTopButton({ label }: BackToTopButtonProps) {
  const [visible, setVisible] = useState(false);
  const { scrollToTop } = useSmoothScroll();

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 420);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          onClick={scrollToTop}
          aria-label={label}
          title={label}
          initial={{ opacity: 0, y: 18, scale: 0.9 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 14, scale: 0.9 }}
          whileHover={{ y: -3, scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          transition={{ duration: 0.2 }}
          className="fixed bottom-6 right-5 sm:right-7 z-40 flex items-center gap-2 rounded-full bg-[#0D5B36] text-white px-4 py-3 shadow-lg shadow-[#0D5B36]/25 border border-white/15 hover:bg-[#094729] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#85F25D] focus-visible:ring-offset-2"
        >
          <i className="ri-arrow-up-line text-lg leading-none" aria-hidden="true" />
          <span className="hidden sm:inline text-xs font-semibold tracking-wide whitespace-nowrap">
            {label}
          </span>
        </motion.button>
      )}
    </AnimatePresence>
  );
}
