import React from 'react';

interface PlumbobProps {
  mood: 'great' | 'okay' | 'low';
  className?: string;
}

export const Plumbob: React.FC<PlumbobProps> = ({
  mood,
  className = 'w-6 h-9',
}) => {
  const colors =
    mood === 'great'
      ? { top: '#4ADE80', left: '#22C55E', right: '#15803D', stroke: '#14532D' }
      : mood === 'okay'
      ? { top: '#FDE047', left: '#FACC15', right: '#CA8A04', stroke: '#713F12' }
      : { top: '#FCA5A5', left: '#EF4444', right: '#B91C1C', stroke: '#7F1D1D' };

  return (
    <svg
      viewBox="0 0 32 48"
      className={`${className} animate-plumbob drop-shadow-sm select-none`}
      aria-hidden="true"
    >
      {/* Upper diamond facets */}
      <polygon points="16,2 4,24 16,20" fill={colors.top} />
      <polygon points="16,2 28,24 16,20" fill={colors.left} />
      {/* Lower diamond facets */}
      <polygon points="4,24 16,46 16,20" fill={colors.left} />
      <polygon points="28,24 16,46 16,20" fill={colors.right} />
      {/* Facet outline */}
      <polygon
        points="16,2 28,24 16,46 4,24"
        fill="none"
        stroke={colors.stroke}
        strokeWidth="1.6"
        strokeLinejoin="round"
      />
      <line x1="16" y1="2" x2="16" y2="46" stroke={colors.stroke} strokeWidth="1" opacity="0.45" />
    </svg>
  );
};
