'use client';

import React from 'react';
import Image from 'next/image';
import vegetablesBasketImg from '@/src/assets/images/produce_vegetables_basket_1796222301689.jpg';
import fruitsAssortedImg from '@/src/assets/images/produce_fruits_assorted_1796222303150.jpg';
import type { ProductVisualKey } from '@/lib/store-data';

interface ProductVisualProps {
  visual: ProductVisualKey;
  alt: string;
  className?: string;
}

export default function ProductVisual({
  visual,
  alt,
  className = 'w-full h-full',
}: ProductVisualProps) {
  if (visual === 'vegetables-basket') {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={vegetablesBasketImg}
          alt={alt}
          fill
          sizes="(max-width: 768px) 160px, 220px"
          className="object-contain mix-blend-multiply p-1"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  if (visual === 'fruits-assorted') {
    return (
      <div className={`relative overflow-hidden ${className}`}>
        <Image
          src={fruitsAssortedImg}
          alt={alt}
          fill
          sizes="(max-width: 768px) 160px, 220px"
          className="object-contain mix-blend-multiply p-1"
          referrerPolicy="no-referrer"
        />
      </div>
    );
  }

  return (
    <div
      className={`relative flex items-center justify-center ${className}`}
      role="img"
      aria-label={alt}
    >
      {renderStudioProduceArt(visual)}
    </div>
  );
}

function renderStudioProduceArt(visual: ProductVisualKey) {
  switch (visual) {
    case 'sunflower-oil':
      return (
        <svg viewBox="0 0 140 140" className="w-[84%] h-[84%] drop-shadow-sm">
          <defs>
            <linearGradient id="oilGrad" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FFE875" />
              <stop offset="55%" stopColor="#F5B81D" />
              <stop offset="100%" stopColor="#D98B0A" />
            </linearGradient>
            <linearGradient id="bottleGlass" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="rgba(255,255,255,0.65)" />
              <stop offset="45%" stopColor="rgba(255,255,255,0.1)" />
              <stop offset="100%" stopColor="rgba(255,255,255,0.45)" />
            </linearGradient>
          </defs>
          <ellipse cx="70" cy="126" rx="34" ry="6" fill="rgba(0,0,0,0.08)" />
          <rect x="61" y="16" width="18" height="12" rx="3" fill="#E39717" />
          <path d="M62 28 L78 28 L82 44 L94 56 L94 116 C94 122 89 125 83 125 L57 125 C51 125 46 122 46 116 L46 56 L58 44 Z" fill="url(#oilGrad)" />
          <path d="M62 28 L78 28 L82 44 L94 56 L94 116 C94 122 89 125 83 125 L57 125 C51 125 46 122 46 116 L46 56 L58 44 Z" fill="url(#bottleGlass)" />
          <rect x="52" y="72" width="36" height="32" rx="5" fill="#FFFDF7" stroke="#E5D3A3" strokeWidth="1" />
          <circle cx="70" cy="86" r="8" fill="#FBBF24" />
          <circle cx="70" cy="86" r="4" fill="#78350F" />
          <path d="M55 62 C55 56 60 52 64 50" stroke="rgba(255,255,255,0.75)" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'green-spinach':
      return (
        <svg viewBox="0 0 140 140" className="w-[88%] h-[88%] drop-shadow-sm">
          <defs>
            <linearGradient id="spinachLeaf1" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#65D66D" />
              <stop offset="100%" stopColor="#1B7A37" />
            </linearGradient>
            <linearGradient id="spinachLeaf2" x1="0" y1="0" x2="0.8" y2="1">
              <stop offset="0%" stopColor="#4BC358" />
              <stop offset="100%" stopColor="#125C29" />
            </linearGradient>
          </defs>
          <ellipse cx="70" cy="122" rx="40" ry="7" fill="rgba(0,0,0,0.08)" />
          <path d="M46 115 C32 94 24 62 42 40 C58 22 76 34 74 62 C72 86 60 104 52 115 Z" fill="url(#spinachLeaf2)" />
          <path d="M94 115 C110 92 116 58 96 38 C78 22 62 40 66 68 C69 88 80 104 88 115 Z" fill="url(#spinachLeaf2)" />
          <path d="M70 118 C46 98 44 52 70 24 C96 52 94 98 70 118 Z" fill="url(#spinachLeaf1)" />
          <path d="M70 120 L70 36 M70 64 L57 52 M70 78 L83 66 M70 92 L58 82" stroke="#A7F3AC" strokeWidth="2" strokeLinecap="round" fill="none" opacity="0.7" />
        </svg>
      );
    case 'pineapple':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <linearGradient id="pineBody" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="60%" stopColor="#EAB308" />
              <stop offset="100%" stopColor="#B45309" />
            </linearGradient>
            <linearGradient id="pineLeaf" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#4ADE80" />
              <stop offset="100%" stopColor="#166534" />
            </linearGradient>
          </defs>
          <ellipse cx="70" cy="126" rx="28" ry="6" fill="rgba(0,0,0,0.09)" />
          <path d="M70 52 C56 30 42 22 36 28 C48 36 56 46 60 56 Z" fill="url(#pineLeaf)" />
          <path d="M70 52 C84 30 98 22 104 28 C92 36 84 46 80 56 Z" fill="url(#pineLeaf)" />
          <path d="M70 52 C64 24 66 12 70 10 C74 12 76 24 70 52 Z" fill="#22C55E" />
          <path d="M62 54 C54 34 50 18 56 16 C62 24 66 40 68 54 Z" fill="#15803D" />
          <path d="M78 54 C86 34 90 18 84 16 C78 24 74 40 72 54 Z" fill="#15803D" />
          <rect x="44" y="50" width="52" height="72" rx="26" fill="url(#pineBody)" />
          <path d="M50 66 L90 102 M46 82 L82 116 M58 54 L94 86 M90 66 L50 102 M94 82 L58 116 M82 54 L46 86" stroke="#92400E" strokeWidth="1.5" opacity="0.35" />
          <ellipse cx="58" cy="72" rx="6" ry="12" fill="rgba(255,255,255,0.22)" transform="rotate(-12 58 72)" />
        </svg>
      );
    case 'mangoes':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <radialGradient id="mango1" cx="38%" cy="32%" r="68%">
              <stop offset="0%" stopColor="#FDE047" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </radialGradient>
            <radialGradient id="mango2" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FEF08A" />
              <stop offset="50%" stopColor="#FB923C" />
              <stop offset="100%" stopColor="#DC2626" />
            </radialGradient>
          </defs>
          <ellipse cx="70" cy="120" rx="44" ry="7" fill="rgba(0,0,0,0.08)" />
          <path d="M44 44 C66 26 98 38 102 64 C106 88 86 114 58 114 C36 114 26 94 30 70 C32 58 36 50 44 44 Z" fill="url(#mango2)" />
          <path d="M62 48 C82 32 114 42 114 70 C114 96 92 116 68 114 C48 112 42 92 46 72 C48 60 54 54 62 48 Z" fill="url(#mango1)" />
          <path d="M64 46 C58 36 50 32 42 36 C48 44 56 48 64 46 Z" fill="#16A34A" />
          <ellipse cx="72" cy="64" rx="10" ry="6" fill="rgba(255,255,255,0.3)" transform="rotate(-25 72 64)" />
        </svg>
      );
    case 'kiwi':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <radialGradient id="kiwiSkin" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#A17247" />
              <stop offset="100%" stopColor="#6D4827" />
            </radialGradient>
            <radialGradient id="kiwiFlesh" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor="#ECFCCB" />
              <stop offset="35%" stopColor="#A3E635" />
              <stop offset="92%" stopColor="#4D7C0F" />
              <stop offset="100%" stopColor="#78502C" />
            </radialGradient>
          </defs>
          <ellipse cx="70" cy="118" rx="44" ry="7" fill="rgba(0,0,0,0.08)" />
          <ellipse cx="52" cy="76" rx="30" ry="36" fill="url(#kiwiSkin)" transform="rotate(-15 52 76)" />
          <circle cx="88" cy="82" r="32" fill="#78502C" />
          <circle cx="88" cy="82" r="28" fill="url(#kiwiFlesh)" />
          <circle cx="88" cy="82" r="9" fill="#F7FEE7" />
          {[0, 30, 60, 90, 120, 150, 180, 210, 240, 270, 300, 330].map((deg) => (
            <circle
              key={deg}
              cx={88 + Math.cos((deg * Math.PI) / 180) * 14}
              cy={82 + Math.sin((deg * Math.PI) / 180) * 14}
              r="1.4"
              fill="#1E293B"
            />
          ))}
        </svg>
      );
    case 'pomegranates':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <radialGradient id="pomGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="45%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#881337" />
            </radialGradient>
          </defs>
          <ellipse cx="70" cy="122" rx="42" ry="7" fill="rgba(0,0,0,0.08)" />
          <path d="M46 32 L52 24 L58 30 L64 24 L70 32 Z" fill="#9F1239" />
          <circle cx="58" cy="74" r="34" fill="url(#pomGrad)" />
          <circle cx="92" cy="86" r="28" fill="#FDE8E8" stroke="#9F1239" strokeWidth="4" />
          <circle cx="86" cy="78" r="4" fill="#BE123C" />
          <circle cx="96" cy="76" r="4" fill="#E11D48" />
          <circle cx="82" cy="88" r="4" fill="#9F1239" />
          <circle cx="92" cy="88" r="4.5" fill="#BE123C" />
          <circle cx="102" cy="87" r="4" fill="#E11D48" />
          <circle cx="88" cy="98" r="4" fill="#BE123C" />
          <circle cx="98" cy="96" r="3.5" fill="#9F1239" />
          <ellipse cx="44" cy="58" rx="7" ry="11" fill="rgba(255,255,255,0.22)" transform="rotate(-25 44 58)" />
        </svg>
      );
    case 'papaya':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <linearGradient id="papSkin" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#84CC16" />
              <stop offset="55%" stopColor="#F59E0B" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
            <linearGradient id="papFlesh" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <ellipse cx="70" cy="120" rx="44" ry="7" fill="rgba(0,0,0,0.08)" />
          <ellipse cx="52" cy="74" rx="28" ry="42" fill="url(#papSkin)" transform="rotate(-12 52 74)" />
          <ellipse cx="86" cy="80" rx="26" ry="38" fill="#65A30D" transform="rotate(14 86 80)" />
          <ellipse cx="86" cy="80" rx="21" ry="33" fill="url(#papFlesh)" transform="rotate(14 86 80)" />
          <ellipse cx="86" cy="80" rx="9" ry="18" fill="#431407" transform="rotate(14 86 80)" />
          {[0, 1, 2, 3, 4, 5].map((i) => (
            <circle key={i} cx={84 + (i % 2) * 5} cy={68 + i * 5} r="2.2" fill="#1C1917" />
          ))}
        </svg>
      );
    case 'strawberries':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <radialGradient id="berryGrad" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FB7185" />
              <stop offset="55%" stopColor="#E11D48" />
              <stop offset="100%" stopColor="#9F1239" />
            </radialGradient>
          </defs>
          <ellipse cx="70" cy="120" rx="42" ry="7" fill="rgba(0,0,0,0.08)" />
          <path d="M26 96 C26 78 114 78 114 96 L104 114 C100 118 40 118 36 114 Z" fill="#FDE6D8" stroke="#E7C4B0" strokeWidth="2" />
          <path d="M46 56 C46 44 74 44 74 56 C74 74 64 88 60 88 C56 88 46 74 46 56 Z" fill="url(#berryGrad)" />
          <path d="M72 54 C72 42 100 42 100 54 C100 72 90 86 86 86 C82 86 72 72 72 54 Z" fill="url(#berryGrad)" />
          <path d="M58 68 C58 56 88 56 88 68 C88 86 78 100 73 100 C68 100 58 86 58 68 Z" fill="url(#berryGrad)" />
          <path d="M52 46 L60 52 L68 46 L60 40 Z M78 44 L86 50 L94 44 L86 38 Z M65 58 L73 64 L81 58 L73 52 Z" fill="#16A34A" />
        </svg>
      );
    case 'green-grapes':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <radialGradient id="grapeG" cx="35%" cy="30%" r="65%">
              <stop offset="0%" stopColor="#ECFCCB" />
              <stop offset="55%" stopColor="#A3E635" />
              <stop offset="100%" stopColor="#4D7C0F" />
            </radialGradient>
          </defs>
          <ellipse cx="70" cy="122" rx="34" ry="6" fill="rgba(0,0,0,0.08)" />
          <path d="M70 22 L70 38 M70 28 C82 22 92 26 94 34 C84 36 76 34 70 28 Z" stroke="#65A30D" strokeWidth="3" fill="#4D7C0F" strokeLinecap="round" />
          {[
            [56, 48], [72, 46], [86, 50],
            [48, 64], [64, 62], [80, 64], [92, 66],
            [54, 80], [70, 78], [84, 82],
            [62, 96], [76, 96], [69, 110],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r="11" fill="url(#grapeG)" stroke="#65A30D" strokeWidth="0.6" />
          ))}
        </svg>
      );
    case 'chicken-breast':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <linearGradient id="chickenG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDE2DF" />
              <stop offset="55%" stopColor="#F4B7B2" />
              <stop offset="100%" stopColor="#E18D86" />
            </linearGradient>
          </defs>
          <ellipse cx="70" cy="116" rx="46" ry="8" fill="rgba(0,0,0,0.08)" />
          <rect x="20" y="72" width="100" height="40" rx="14" fill="#F8FAFC" stroke="#CBD5E1" strokeWidth="2" />
          <path d="M34 86 C34 62 72 52 94 64 C108 72 108 94 90 100 C66 106 34 102 34 86 Z" fill="url(#chickenG)" />
          <path d="M52 72 C64 68 78 72 86 78" stroke="rgba(255,255,255,0.55)" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M40 62 C36 52 46 46 54 54" stroke="#22C55E" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'dairy-eggs':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <linearGradient id="milkBottle" x1="0" y1="0" x2="1" y2="0">
              <stop offset="0%" stopColor="#FFFFFF" />
              <stop offset="65%" stopColor="#F1F5F9" />
              <stop offset="100%" stopColor="#CBD5E1" />
            </linearGradient>
            <radialGradient id="eggG" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FEF3C7" />
              <stop offset="65%" stopColor="#E5A973" />
              <stop offset="100%" stopColor="#B87440" />
            </radialGradient>
          </defs>
          <ellipse cx="70" cy="122" rx="44" ry="7" fill="rgba(0,0,0,0.08)" />
          <rect x="44" y="20" width="22" height="8" rx="3" fill="#3B82F6" />
          <path d="M46 28 L64 28 L66 44 L76 56 L76 114 C76 119 72 121 67 121 L43 121 C38 121 34 119 34 114 L34 56 L44 44 Z" fill="url(#milkBottle)" stroke="#CBD5E1" strokeWidth="1.5" />
          <rect x="38" y="68" width="34" height="24" rx="4" fill="#DBEAFE" />
          <ellipse cx="88" cy="102" rx="14" ry="18" fill="url(#eggG)" transform="rotate(-12 88 102)" />
          <ellipse cx="104" cy="105" rx="13" ry="17" fill="url(#eggG)" transform="rotate(14 104 105)" />
        </svg>
      );
    case 'bakery-bread':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <radialGradient id="crustG" cx="40%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FCD34D" />
              <stop offset="55%" stopColor="#D97706" />
              <stop offset="100%" stopColor="#92400E" />
            </radialGradient>
          </defs>
          <ellipse cx="70" cy="120" rx="46" ry="7" fill="rgba(0,0,0,0.08)" />
          <path d="M26 88 C26 52 114 52 114 88 C114 108 98 114 70 114 C42 114 26 108 26 88 Z" fill="url(#crustG)" />
          <path d="M46 66 L58 76 M68 62 L80 74 M90 66 L98 76" stroke="#FEF3C7" strokeWidth="3.5" strokeLinecap="round" />
          <path d="M40 94 C44 82 64 82 68 94 C64 100 44 100 40 94 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1" />
        </svg>
      );
    case 'salmon-fish':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <linearGradient id="salmonG" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="55%" stopColor="#FB7185" />
              <stop offset="100%" stopColor="#E11D48" />
            </linearGradient>
          </defs>
          <ellipse cx="70" cy="116" rx="46" ry="7" fill="rgba(0,0,0,0.08)" />
          <path d="M24 92 C28 60 66 48 112 58 L106 104 C72 108 32 104 24 92 Z" fill="url(#salmonG)" />
          <path d="M40 66 C48 78 48 92 44 98 M58 60 C66 74 66 92 62 102 M78 58 C86 72 86 92 82 102 M96 58 C102 72 102 88 98 100" stroke="#FFF1F2" strokeWidth="2.5" strokeLinecap="round" fill="none" opacity="0.75" />
          <circle cx="96" cy="94" r="14" fill="#FACC15" stroke="#FEF08A" strokeWidth="2" />
        </svg>
      );
    case 'citrus-juice':
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <linearGradient id="juiceG" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#FDBA74" />
              <stop offset="100%" stopColor="#EA580C" />
            </linearGradient>
          </defs>
          <ellipse cx="70" cy="122" rx="38" ry="6" fill="rgba(0,0,0,0.08)" />
          <path d="M46 42 L94 42 L86 116 C86 120 54 120 54 116 Z" fill="#FFF7ED" stroke="#FED7AA" strokeWidth="2" />
          <path d="M49 54 L91 54 L84 114 C84 117 56 117 56 114 Z" fill="url(#juiceG)" />
          <circle cx="48" cy="44" r="14" fill="#F97316" stroke="#FFEDD5" strokeWidth="2" />
          <path d="M76 42 L92 18" stroke="#16A34A" strokeWidth="4" strokeLinecap="round" />
          <path d="M62 42 C60 32 70 26 74 34 C72 40 66 42 62 42 Z" fill="#22C55E" />
        </svg>
      );
    case 'red-tomatoes':
    default:
      return (
        <svg viewBox="0 0 140 140" className="w-[86%] h-[86%] drop-shadow-sm">
          <defs>
            <radialGradient id="tomG" cx="35%" cy="30%" r="70%">
              <stop offset="0%" stopColor="#FCA5A5" />
              <stop offset="45%" stopColor="#EF4444" />
              <stop offset="100%" stopColor="#991B1B" />
            </radialGradient>
          </defs>
          <ellipse cx="70" cy="120" rx="42" ry="7" fill="rgba(0,0,0,0.08)" />
          <circle cx="52" cy="82" r="28" fill="url(#tomG)" />
          <circle cx="88" cy="88" r="26" fill="url(#tomG)" />
          <path d="M44 54 L52 60 L60 54 L52 48 Z M80 62 L88 68 L96 62 L88 56 Z" fill="#15803D" />
          <ellipse cx="42" cy="70" rx="5" ry="8" fill="rgba(255,255,255,0.3)" transform="rotate(-25 42 70)" />
        </svg>
      );
  }
}
