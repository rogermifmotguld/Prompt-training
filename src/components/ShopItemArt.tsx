import React from 'react';
import { PetShopItemId } from '../data/gameData';

interface ShopItemArtProps {
  itemId: PetShopItemId;
  className?: string;
}

export const ShopItemArt: React.FC<ShopItemArtProps> = ({
  itemId,
  className = 'w-16 h-16',
}) => {
  switch (itemId) {
    case 'badanka':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="30" cy="41" rx="19" ry="13" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.2" />
          <circle cx="40" cy="24" r="11" fill="#FACC15" stroke="#CA8A04" strokeWidth="2.2" />
          <path d="M50 22 L60 25 L50 29 Z" fill="#EA580C" />
          <circle cx="43" cy="21" r="2" fill="#0F172A" />
          <path d="M18 39 Q28 33 36 41" fill="none" stroke="#FEF08A" strokeWidth="2.4" strokeLinecap="round" />
        </svg>
      );

    case 'jordgubbsschampo':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <rect x="19" y="18" width="26" height="38" rx="8" fill="#F472B6" stroke="#BE185D" strokeWidth="2.2" />
          <rect x="25" y="9" width="14" height="9" rx="3" fill="#FFFFFF" stroke="#BE185D" strokeWidth="2" />
          <circle cx="32" cy="37" r="7.5" fill="#FCE7F3" />
          <path d="M32 32 C28 32, 27 39, 32 42 C37 39, 36 32, 32 32 Z" fill="#E11D48" />
          <path d="M29 31 L32 33 L35 31" fill="none" stroke="#16A34A" strokeWidth="2" strokeLinecap="round" />
        </svg>
      );

    case 'pipboll':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <circle cx="32" cy="32" r="21" fill="#0EA5E9" stroke="#0369A1" strokeWidth="2.4" />
          <path d="M16 22 Q32 30 48 22" fill="none" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" />
          <circle cx="24" cy="21" r="4" fill="#E0F2FE" opacity="0.8" />
        </svg>
      );

    case 'morotsleksak':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-32 32 34)">
            <path
              d="M12 34 L46 23 L46 45 Z"
              fill="#F97316"
              stroke="#C2410C"
              strokeWidth="2.2"
              strokeLinejoin="round"
            />
            <path d="M46 29 Q57 22 58 29 Q52 34 46 34 Q55 39 54 45 Q47 41 46 37" fill="#22C55E" stroke="#15803D" strokeWidth="1.6" />
          </g>
        </svg>
      );

    case 'blarosett':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path d="M32 32 L12 18 L12 46 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" strokeLinejoin="round" />
          <path d="M32 32 L52 18 L52 46 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="2.2" strokeLinejoin="round" />
          <circle cx="32" cy="32" r="7" fill="#0EA5E9" stroke="#0284C7" strokeWidth="2.2" />
        </svg>
      );

    case 'stjarnhalsband':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <ellipse cx="32" cy="26" rx="20" ry="12" fill="none" stroke="#DC2626" strokeWidth="6" />
          <circle cx="32" cy="43" r="9.5" fill="#FACC15" stroke="#B45309" strokeWidth="2" />
          <text x="32" y="47" textAnchor="middle" fontSize="12" fill="#78350F" fontWeight="bold">
            ★
          </text>
        </svg>
      );

    case 'hundkex':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <g transform="rotate(-18 32 32)">
            <rect x="16" y="26" width="32" height="12" rx="4" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <circle cx="15" cy="25" r="6.5" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <circle cx="15" cy="39" r="6.5" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <circle cx="49" cy="25" r="6.5" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <circle cx="49" cy="39" r="6.5" fill="#D97706" stroke="#92400E" strokeWidth="2" />
            <rect x="17" y="28" width="30" height="8" fill="#F59E0B" />
          </g>
        </svg>
      );

    case 'kungakrona':
      return (
        <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
          <path
            d="M10 46 L14 20 L25 32 L32 14 L39 32 L50 20 L54 46 Z"
            fill="#FACC15"
            stroke="#B45309"
            strokeWidth="2.4"
            strokeLinejoin="round"
          />
          <circle cx="32" cy="36" r="3.5" fill="#EC4899" />
          <circle cx="20" cy="38" r="2.5" fill="#38BDF8" />
          <circle cx="44" cy="38" r="2.5" fill="#38BDF8" />
        </svg>
      );
  }
};
