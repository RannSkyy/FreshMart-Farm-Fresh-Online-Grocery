'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface WordRevealHeadingProps {
  text: string;
  as?: 'h1' | 'h2' | 'h3';
  className?: string;
}

export default function WordRevealHeading({
  text,
  as: Tag = 'h2',
  className = '',
}: WordRevealHeadingProps) {
  const containerRef = useRef<HTMLHeadingElement | null>(null);
  const words = text.split(' ');

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)'
    ).matches;

    if (prefersReducedMotion) {
      return;
    }

    const ctx = gsap.context(() => {
      const wordSpans = el.querySelectorAll('.fm-word-inner');
      if (!wordSpans.length) return;

      gsap.fromTo(
        wordSpans,
        {
          yPercent: 110,
          opacity: 0,
        },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.65,
          stagger: 0.055,
          ease: 'power3.out',
          clearProps: 'transform,opacity',
          scrollTrigger: {
            trigger: el,
            start: 'top 92%',
            once: true,
          },
        }
      );
    }, el);

    return () => ctx.revert();
  }, [text]);

  return (
    <Tag ref={containerRef} className={`text-balance ${className}`}>
      {words.map((word, index) => (
        <React.Fragment key={`${word}-${index}`}>
          <span className="inline-block overflow-hidden align-bottom pb-[0.08em] -mb-[0.08em]">
            <span className="fm-word-inner inline-block">{word}</span>
          </span>
          {index < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </Tag>
  );
}
