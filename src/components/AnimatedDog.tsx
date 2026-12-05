import React from 'react';
import { BathStage, PetShopItemId } from '../data/gameData';

interface AnimatedDogProps {
  stage: BathStage;
  isShaking?: boolean;
  equippedAccessories: PetShopItemId[];
  strawberryShampoo?: boolean;
  onPetDog?: () => void;
  className?: string;
}

export const AnimatedDog: React.FC<AnimatedDogProps> = ({
  stage,
  isShaking = false,
  equippedAccessories,
  strawberryShampoo = false,
  onPetDog,
  className = 'w-60 h-60',
}) => {
  const isDirty = stage === 'dirty';
  const isWet = stage === 'wet' || stage === 'rinsed';
  const isSoapy = stage === 'soapy';
  const isClean = stage === 'dried' || stage === 'finished';

  const hasBow = equippedAccessories.includes('blarosett');
  const hasCollar = equippedAccessories.includes('stjarnhalsband');
  const hasCrown = equippedAccessories.includes('kungakrona');

  const foamFill = strawberryShampoo ? '#FCE7F3' : '#FFFFFF';
  const foamStroke = strawberryShampoo ? '#F472B6' : '#BAE6FD';

  return (
    <svg
      viewBox="0 0 240 230"
      onClick={onPetDog}
      className={`${className} ${isShaking ? 'animate-dog-shake' : 'animate-gentle-bob'} ${
        onPetDog ? 'cursor-pointer' : ''
      } select-none`}
      role="img"
      aria-label="Animerad fluffig vit och grå hund"
    >
      {/* Wagging fluffy white tail */}
      <g className={isClean ? 'animate-tail-wag-fast' : 'animate-tail-wag'}>
        <path
          d="M174 148 C195 138, 206 118, 198 106 C191 96, 178 106, 174 124 Z"
          fill="#F8FAFC"
          stroke="#94A3B8"
          strokeWidth="2"
        />
      </g>

      {/* Fluffy dog body */}
      <g>
        <path
          d="M68 150 C62 126, 86 112, 120 112 C154 112, 178 128, 174 156 C171 178, 154 192, 120 192 C84 192, 72 174, 68 150 Z"
          fill={isWet ? '#E2E8F0' : '#F8FAFC'}
          stroke="#94A3B8"
          strokeWidth="2"
        />
        {/* Front paws */}
        <ellipse cx="92" cy="186" rx="16" ry="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
        <ellipse cx="148" cy="186" rx="16" ry="12" fill="#FFFFFF" stroke="#94A3B8" strokeWidth="1.8" />
        <line x1="88" y1="186" x2="88" y2="195" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="96" y1="186" x2="96" y2="195" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="144" y1="186" x2="144" y2="195" stroke="#94A3B8" strokeWidth="1.4" />
        <line x1="152" y1="186" x2="152" y2="195" stroke="#94A3B8" strokeWidth="1.4" />
      </g>

      {/* Optional Star Collar */}
      {hasCollar && (
        <g>
          <path
            d="M84 126 Q120 140 156 126"
            fill="none"
            stroke="#DC2626"
            strokeWidth="8"
            strokeLinecap="round"
          />
          <circle cx="120" cy="138" r="7.5" fill="#FBBF24" stroke="#B45309" strokeWidth="1.5" />
          <text x="120" y="141.5" textAnchor="middle" fontSize="9" fill="#78350F" fontWeight="bold">
            ★
          </text>
        </g>
      )}

      {/* Fluffy Head Group */}
      <g>
        {/* Left charcoal-grey fluffy ear */}
        <g className="animate-ear-perk">
          <path
            d="M68 62 C44 64, 34 90, 44 108 C54 114, 70 100, 74 82 Z"
            fill="#64748B"
            stroke="#475569"
            strokeWidth="1.8"
          />
          <path d="M48 80 C44 92, 48 102, 56 104" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Right charcoal-grey fluffy ear */}
        <g className="animate-ear-perk">
          <path
            d="M172 62 C196 64, 206 90, 196 108 C186 114, 170 100, 166 82 Z"
            fill="#64748B"
            stroke="#475569"
            strokeWidth="1.8"
          />
          <path d="M192 80 C196 92, 192 102, 184 104" fill="none" stroke="#CBD5E1" strokeWidth="2.5" strokeLinecap="round" />
        </g>

        {/* Fluffy scruffy white & grey head outline */}
        <path
          d="M72 64
             Q76 42 96 42
             Q108 32 120 40
             Q134 32 146 42
             Q166 42 168 66
             Q178 86 168 104
             Q156 126 120 128
             Q84 126 72 104
             Q62 86 72 64 Z"
          fill={isWet ? '#E2E8F0' : '#FFFFFF'}
          stroke="#94A3B8"
          strokeWidth="2"
        />

        {/* Soft grey forehead & eye patches matching the real dog! */}
        <path
          d="M76 66 C82 50, 96 52, 106 66 C112 76, 104 92, 88 92 C74 92, 72 78, 76 66 Z"
          fill="#94A3B8"
          opacity="0.45"
        />
        <path
          d="M164 66 C158 50, 144 52, 134 66 C128 76, 136 92, 152 92 C166 92, 168 78, 164 66 Z"
          fill="#94A3B8"
          opacity="0.45"
        />

        {/* Fluffy white snout / muzzle */}
        <ellipse cx="120" cy="100" rx="28" ry="21" fill="#FFFFFF" />

        {/* Expressive glossy dark eyes */}
        <g className="animate-blink">
          <circle cx="96" cy="79" r="8.2" fill="#0F172A" />
          <circle cx="93.5" cy="76" r="2.6" fill="#FFFFFF" />
          <circle cx="99" cy="82" r="1.2" fill="#FFFFFF" />

          <circle cx="144" cy="79" r="8.2" fill="#0F172A" />
          <circle cx="141.5" cy="76" r="2.6" fill="#FFFFFF" />
          <circle cx="147" cy="82" r="1.2" fill="#FFFFFF" />
        </g>

        {/* Shiny black dog nose */}
        <path
          d="M111 94 C111 89, 129 89, 129 94 C129 101, 123 106, 120 106 C117 106, 111 101, 111 94 Z"
          fill="#111827"
        />
        <ellipse cx="117" cy="93" rx="3" ry="1.5" fill="#475569" />

        {/* Mouth & happy pink tongue */}
        <path
          d="M110 109 Q115 114 120 108 Q125 114 130 109"
          fill="none"
          stroke="#475569"
          strokeWidth="2"
          strokeLinecap="round"
        />
        {isClean && (
          <path
            d="M115 111 C115 122, 125 122, 125 111 Z"
            fill="#FB7185"
            stroke="#E11D48"
            strokeWidth="1.2"
          />
        )}

        {/* DIRTY STATE: mud spots + colorful sprinkles on forehead & chin like the photo! */}
        {isDirty && (
          <g>
            {/* Mud smudges */}
            <ellipse cx="88" cy="154" rx="12" ry="7" fill="#A16207" opacity="0.45" />
            <ellipse cx="148" cy="146" rx="10" ry="6" fill="#854D0E" opacity="0.4" />
            <ellipse cx="92" cy="186" rx="9" ry="5" fill="#78350F" opacity="0.45" />
            <ellipse cx="150" cy="188" rx="8" ry="5" fill="#78350F" opacity="0.4" />
            {/* Tiny colorful sprinkles on forehead and chin */}
            <rect x="94" y="54" width="6" height="2.4" rx="1" transform="rotate(18 94 54)" fill="#FACC15" />
            <rect x="115" y="114" width="6" height="2.4" rx="1" transform="rotate(-14 115 114)" fill="#38BDF8" />
            <rect x="124" y="118" width="6" height="2.4" rx="1" transform="rotate(32 124 118)" fill="#FACC15" />
            <rect x="132" y="114" width="6" height="2.4" rx="1" transform="rotate(-28 132 114)" fill="#4ADE80" />
          </g>
        )}

        {/* WET / RINSED STATE: water droplets */}
        {isWet && (
          <g>
            <path d="M84 96 C81 102, 87 102, 84 96 Z" fill="#38BDF8" className="animate-drop-fall" />
            <path d="M156 96 C153 102, 159 102, 156 96 Z" fill="#38BDF8" className="animate-drop-fall" />
            <path d="M120 124 C117 131, 123 131, 120 124 Z" fill="#0EA5E9" className="animate-drop-fall" />
          </g>
        )}

        {/* SOAPY STATE: fluffy soap foam puffs */}
        {isSoapy && (
          <g>
            <circle cx="96" cy="48" r="12" fill={foamFill} stroke={foamStroke} strokeWidth="1.6" />
            <circle cx="114" cy="42" r="14" fill={foamFill} stroke={foamStroke} strokeWidth="1.6" />
            <circle cx="134" cy="46" r="11" fill={foamFill} stroke={foamStroke} strokeWidth="1.6" />
            <circle cx="82" cy="136" r="13" fill={foamFill} stroke={foamStroke} strokeWidth="1.6" />
            <circle cx="106" cy="144" r="15" fill={foamFill} stroke={foamStroke} strokeWidth="1.6" />
            <circle cx="132" cy="142" r="14" fill={foamFill} stroke={foamStroke} strokeWidth="1.6" />
            <circle cx="152" cy="136" r="12" fill={foamFill} stroke={foamStroke} strokeWidth="1.6" />
          </g>
        )}

        {/* Optional Sky-Blue Bow */}
        {hasBow && (
          <g transform="translate(65, 48) rotate(-20)">
            <path d="M0 6 L-12 0 L-12 12 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
            <path d="M0 6 L12 0 L12 12 Z" fill="#38BDF8" stroke="#0284C7" strokeWidth="1.4" />
            <circle cx="0" cy="6" r="3.5" fill="#0EA5E9" stroke="#0284C7" strokeWidth="1.2" />
          </g>
        )}

        {/* Optional Little Gold Crown */}
        {hasCrown && (
          <g transform="translate(102, 16)">
            <path
              d="M0 20 L4 4 L12 13 L18 0 L24 13 L32 4 L36 20 Z"
              fill="#FACC15"
              stroke="#B45309"
              strokeWidth="1.6"
              strokeLinejoin="round"
            />
            <circle cx="18" cy="14" r="2.2" fill="#EC4899" />
          </g>
        )}
      </g>
    </svg>
  );
};
