import React from 'react';

export type GirlPose = 'idle' | 'bathing' | 'drying' | 'celebrating' | 'shopping';

interface AnimatedGirlProps {
  pose?: GirlPose;
  className?: string;
  holdingItem?: 'shower' | 'shampoo' | 'towel' | 'brush' | 'basket' | 'none';
}

export const AnimatedGirl: React.FC<AnimatedGirlProps> = ({
  pose = 'idle',
  className = 'w-56 h-80',
  holdingItem = 'none',
}) => {
  const isCelebrating = pose === 'celebrating';
  const isWorking = pose === 'bathing' || pose === 'drying';

  return (
    <svg
      viewBox="0 0 220 330"
      className={`${className} ${isCelebrating ? 'animate-celebrate' : 'animate-gentle-bob'} select-none`}
      role="img"
      aria-label="Animerad flicka med glasögon, leopardbyxor och prickiga strumpor"
    >
      <defs>
        {/* Leopard print pattern matching her flared pants */}
        <pattern id="leopardPantsPattern" width="22" height="22" patternUnits="userSpaceOnUse">
          <rect width="22" height="22" fill="#C79E74" />
          <path
            d="M4 5 C6 3, 9 4, 8 7 C7 9, 3 8, 4 5 Z"
            fill="#8D5A36"
            stroke="#3B2314"
            strokeWidth="1.4"
          />
          <path
            d="M14 3 C17 2, 19 5, 17 8 C15 9, 13 6, 14 3 Z"
            fill="#9B6740"
            stroke="#3B2314"
            strokeWidth="1.3"
          />
          <path
            d="M8 14 C11 12, 14 14, 13 18 C11 20, 7 18, 8 14 Z"
            fill="#8D5A36"
            stroke="#3B2314"
            strokeWidth="1.5"
          />
          <circle cx="18" cy="15" r="1.4" fill="#3B2314" />
          <circle cx="3" cy="17" r="1.2" fill="#3B2314" />
        </pattern>

        {/* Light blue polka-dot socks pattern */}
        <pattern id="polkaSockPattern" width="12" height="12" patternUnits="userSpaceOnUse">
          <rect width="12" height="12" fill="#A5D8F3" />
          <circle cx="4" cy="4" r="1.6" fill="#FFFFFF" />
          <circle cx="10" cy="10" r="1.6" fill="#FFFFFF" />
        </pattern>
      </defs>

      {/* Soft ground shadow */}
      <ellipse cx="110" cy="316" rx="52" ry="9" fill="#CBD5E1" opacity="0.65" />

      {/* Back blonde hair layer */}
      <path
        d="M72 52 C62 85, 62 126, 72 142 C88 148, 132 148, 148 142 C158 124, 156 84, 146 52 Z"
        fill="#E5BA57"
      />

      {/* Polka-dot socks / feet */}
      <g>
        {/* Left sock */}
        <path
          d="M74 288 L88 288 L87 308 C87 313, 73 315, 68 312 C64 309, 68 300, 74 288 Z"
          fill="url(#polkaSockPattern)"
          stroke="#64748B"
          strokeWidth="1.2"
        />
        {/* Right sock */}
        <path
          d="M132 288 L146 288 C152 300, 156 309, 152 312 C147 315, 133 313, 133 308 Z"
          fill="url(#polkaSockPattern)"
          stroke="#64748B"
          strokeWidth="1.2"
        />
      </g>

      {/* Leopard-print flared pants */}
      <g>
        {/* Left flared leg */}
        <path
          d="M84 196 L109 196 L105 292 L65 292 C72 256, 78 228, 84 196 Z"
          fill="url(#leopardPantsPattern)"
          stroke="#3B2314"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Right flared leg */}
        <path
          d="M111 196 L136 196 C142 228, 148 256, 155 292 L115 292 Z"
          fill="url(#leopardPantsPattern)"
          stroke="#3B2314"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Waistband */}
        <rect x="83" y="191" width="54" height="10" rx="3" fill="#8D5A36" stroke="#3B2314" strokeWidth="1.3" />
      </g>

      {/* Light grey-lilac t-shirt ("BAND" tee) */}
      <g>
        <path
          d="M76 116 L54 136 L67 152 L80 142 L82 195 L138 195 L140 142 L153 152 L166 136 L144 116 C132 122, 88 122, 76 116 Z"
          fill="#D4CED9"
          stroke="#64748B"
          strokeWidth="1.6"
          strokeLinejoin="round"
        />
        {/* Shirt text print */}
        <text
          x="110"
          y="153"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="11"
          fontWeight="800"
          letterSpacing="1.2"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          IN
        </text>
        <text
          x="110"
          y="168"
          textAnchor="middle"
          fill="#F8FAFC"
          fontSize="14"
          fontWeight="800"
          letterSpacing="1.4"
          fontFamily="Bricolage Grotesque, sans-serif"
        >
          BAND
        </text>
      </g>

      {/* Neck */}
      <rect x="102" y="102" width="16" height="18" rx="6" fill="#FAD7BE" />

      {/* Arms depending on pose */}
      {isCelebrating ? (
        <g>
          {/* Left arm raised in Peace / V sign */}
          <path
            d="M64 140 C48 124, 42 104, 44 88"
            fill="none"
            stroke="#FAD7BE"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle cx="44" cy="84" r="7" fill="#FAD7BE" />
          {/* V fingers left */}
          <line x1="41" y1="79" x2="36" y2="66" stroke="#FAD7BE" strokeWidth="4" strokeLinecap="round" />
          <line x1="47" y1="79" x2="52" y2="66" stroke="#FAD7BE" strokeWidth="4" strokeLinecap="round" />

          {/* Right arm raised in Peace / V sign */}
          <path
            d="M156 140 C172 124, 178 104, 176 88"
            fill="none"
            stroke="#FAD7BE"
            strokeWidth="12"
            strokeLinecap="round"
          />
          <circle cx="176" cy="84" r="7" fill="#FAD7BE" />
          {/* V fingers right */}
          <line x1="173" y1="79" x2="168" y2="66" stroke="#FAD7BE" strokeWidth="4" strokeLinecap="round" />
          <line x1="179" y1="79" x2="184" y2="66" stroke="#FAD7BE" strokeWidth="4" strokeLinecap="round" />
        </g>
      ) : (
        <g>
          {/* Left arm */}
          <path
            d="M64 140 C56 156, 58 172, 66 184"
            fill="none"
            stroke="#FAD7BE"
            strokeWidth="11"
            strokeLinecap="round"
          />
          <circle cx="67" cy="186" r="6.5" fill="#FAD7BE" />

          {/* Right arm (animated when bathing/drying) */}
          <g className={isWorking ? 'animate-scrub-arm' : ''}>
            <path
              d="M156 140 C170 154, 174 168, 166 182"
              fill="none"
              stroke="#FAD7BE"
              strokeWidth="11"
              strokeLinecap="round"
            />
            <circle cx="166" cy="184" r="6.5" fill="#FAD7BE" />

            {/* Held tool */}
            {holdingItem === 'shower' && (
              <g transform="translate(158, 172)">
                <path d="M8 14 L24 4 L30 12 L16 20 Z" fill="#0284C7" stroke="#0F172A" strokeWidth="1.4" />
                <ellipse cx="29" cy="8" rx="4" ry="7" transform="rotate(-32 29 8)" fill="#E0F2FE" stroke="#0284C7" strokeWidth="1.4" />
              </g>
            )}

            {holdingItem === 'shampoo' && (
              <g transform="translate(160, 164)">
                <rect x="0" y="6" width="16" height="24" rx="5" fill="#EC4899" stroke="#831843" strokeWidth="1.4" />
                <rect x="4" y="1" width="8" height="6" rx="2" fill="#FFFFFF" stroke="#831843" strokeWidth="1.2" />
              </g>
            )}

            {holdingItem === 'towel' && (
              <g transform="translate(152, 168)">
                <rect x="0" y="4" width="26" height="22" rx="5" fill="#FEF3C7" stroke="#D97706" strokeWidth="1.5" />
                <line x1="4" y1="12" x2="22" y2="12" stroke="#F59E0B" strokeWidth="2.5" />
                <line x1="4" y1="18" x2="22" y2="18" stroke="#F59E0B" strokeWidth="2.5" />
              </g>
            )}

            {holdingItem === 'brush' && (
              <g transform="translate(158, 170)">
                <ellipse cx="14" cy="8" rx="11" ry="6" fill="#0EA5E9" stroke="#0369A1" strokeWidth="1.4" />
                <line x1="0" y1="12" x2="8" y2="12" stroke="#0369A1" strokeWidth="4" strokeLinecap="round" />
              </g>
            )}

            {holdingItem === 'basket' && (
              <g transform="translate(148, 176)">
                <path d="M0 8 L34 8 L29 28 L5 28 Z" fill="#F59E0B" stroke="#92400E" strokeWidth="1.5" />
                <path d="M6 8 C8 -2, 26 -2, 28 8" fill="none" stroke="#92400E" strokeWidth="2.2" />
              </g>
            )}
          </g>
        </g>
      )}

      {/* Head */}
      <g>
        {/* Ears */}
        <circle cx="74" cy="76" r="6.5" fill="#F3C5A5" />
        <circle cx="146" cy="76" r="6.5" fill="#F3C5A5" />

        {/* Face */}
        <ellipse cx="110" cy="76" rx="34" ry="36" fill="#FAD7BE" stroke="#D9A88A" strokeWidth="1.2" />

        {/* Rosy cheeks */}
        <ellipse cx="88" cy="85" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.55" />
        <ellipse cx="132" cy="85" rx="6" ry="3.5" fill="#FCA5A5" opacity="0.55" />

        {/* Eyes */}
        <g className="animate-blink">
          <ellipse cx="95" cy="74" rx="4.2" ry="5" fill="#1E293B" />
          <circle cx="96.5" cy="72" r="1.5" fill="#FFFFFF" />
          <ellipse cx="125" cy="74" rx="4.2" ry="5" fill="#1E293B" />
          <circle cx="126.5" cy="72" r="1.5" fill="#FFFFFF" />
        </g>

        {/* Signature Dark Rectangular Glasses */}
        <g>
          <rect
            x="79"
            y="64"
            width="27"
            height="19"
            rx="4"
            fill="rgba(255,255,255,0.18)"
            stroke="#1E293B"
            strokeWidth="3.2"
          />
          <rect
            x="114"
            y="64"
            width="27"
            height="19"
            rx="4"
            fill="rgba(255,255,255,0.18)"
            stroke="#1E293B"
            strokeWidth="3.2"
          />
          <line x1="106" y1="72" x2="114" y2="72" stroke="#1E293B" strokeWidth="3" />
          <line x1="74" y1="71" x2="79" y2="71" stroke="#1E293B" strokeWidth="2.5" />
          <line x1="141" y1="71" x2="146" y2="71" stroke="#1E293B" strokeWidth="2.5" />
        </g>

        {/* Cute nose */}
        <path d="M109 79 Q112 83 108 85" fill="none" stroke="#C89272" strokeWidth="1.8" strokeLinecap="round" />

        {/* Mouth */}
        {isCelebrating ? (
          <g>
            <path d="M98 92 Q110 105 122 92 Z" fill="#991B1B" />
            <ellipse cx="110" cy="99" rx="5.5" ry="3.5" fill="#FB7185" />
          </g>
        ) : (
          <path d="M100 93 Q110 101 120 93" fill="none" stroke="#9A3412" strokeWidth="2.4" strokeLinecap="round" />
        )}

        {/* Front blonde hair strands & bangs */}
        <path
          d="M72 72 C72 40, 96 32, 112 34 C132 34, 148 44, 148 72 C144 58, 134 50, 122 52 C110 54, 102 46, 94 52 C84 58, 76 62, 72 72 Z"
          fill="#F5D27B"
        />
        {/* Side hair framing face past shoulders */}
        <path
          d="M74 66 C66 88, 65 118, 73 138 C78 138, 82 126, 80 104 C79 88, 78 76, 74 66 Z"
          fill="#F5D27B"
        />
        <path
          d="M146 66 C154 88, 155 118, 147 138 C142 138, 138 126, 140 104 C141 88, 142 76, 146 66 Z"
          fill="#F5D27B"
        />
      </g>
    </svg>
  );
};
