import React, { useId, useState } from 'react';

export interface EsplendorLogoProps {
  variant?: 'gold' | 'dark' | 'light' | 'terracotta';
  layout?: 'stacked' | 'horizontal' | 'icon-only';
  size?: 'xs' | 'sm' | 'md' | 'lg';
  showText?: boolean;
  className?: string;
  imgClassName?: string;
  enhancedLuminosity?: boolean;
}

export function EsplendorLogo({
  variant = 'gold',
  layout = 'stacked',
  size = 'md',
  showText = true,
  className = '',
  imgClassName = '',
  enhancedLuminosity = false
}: EsplendorLogoProps) {
  const uniqueId = useId().replace(/:/g, '');
  const [usePngLogo, setUsePngLogo] = useState(true);

  // Size configurations for PNG and SVG (Strictly enforcing min 35px rule per 2026 Brand Guidelines)
  const dimensions = {
    xs: { iconW: 40, iconH: 42, text: 'text-xs tracking-[0.22em]', gap: 'gap-1', pngH: 'h-[44px] sm:h-[53px] min-h-[40px]' },
    sm: { iconW: 48, iconH: 53, text: 'text-xs sm:text-sm tracking-[0.26em]', gap: 'gap-1.5', pngH: 'h-[62px] sm:h-[70px] min-h-[48px]' },
    md: { iconW: 62, iconH: 68, text: 'text-base sm:text-lg tracking-[0.28em]', gap: 'gap-2', pngH: 'h-[88px] sm:h-[105px] md:h-[120px] min-h-[62px]' },
    lg: { iconW: 88, iconH: 97, text: 'text-2xl sm:text-3xl tracking-[0.32em]', gap: 'gap-3', pngH: 'h-[140px] sm:h-[175px] min-h-[88px]' }
  };

  const { iconW, iconH, text: textStyle, gap, pngH } = dimensions[size];

  const maskId = `arch-mask-${uniqueId}`;

  // Rich metallic palette tuned for light vs dark surfaces
  const isLight = variant === 'light';

  return (
    <div
      className={`inline-flex select-none transition-all duration-300 ${
        layout === 'stacked'
          ? `flex-col items-center justify-center text-center ${gap}`
          : layout === 'horizontal'
          ? `flex-row items-center ${gap}`
          : 'items-center justify-center'
      } ${className}`}
    >
      {/* Custom Uploaded PNG Logo (/public/logo.png) - original proportions, brightened contrast, no shadows or distortion */}
      {usePngLogo && (
        <img
          src="/logo.png"
          alt="Esplendor"
          className={`${pngH} w-auto max-w-[420px] object-contain brightness-[1.18] contrast-[1.16] saturate-[1.06] ${imgClassName}`}
          onError={() => setUsePngLogo(false)}
        />
      )}

      {/* Precision Vector Emblem (displayed only if PNG is not present) - flat colors, no shadows, gradients, or effects */}
      {!usePngLogo && (
        <svg
          width={iconW}
          height={iconH}
          viewBox="0 0 240 200"
          preserveAspectRatio="xMidYMid meet"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="shrink-0"
          aria-hidden="true"
        >
        <defs>
          {/* Negative Space Arch Mask: cuts out the doorway behind the green leaf */}
          <mask id={maskId}>
            <rect x="0" y="0" width="240" height="200" fill="#ffffff" />
            <path
              d="M 102 153 L 102 136 C 102 108 111 94 120 94 C 129 94 138 108 138 136 L 138 153 Z"
              fill="#000000"
            />
          </mask>
        </defs>

        {/* 5 Vertical Architectural Pillars with Arch Cutout Mask */}
        <g mask={`url(#${maskId})`}>
          {/* 1. Outer Left Pillar (Chiseled angle towards center) */}
          <path d="M 76 150 L 76 72 L 91 54 L 91 150 Z" fill={isLight ? '#AE793B' : '#F2DC92'} />

          {/* 2. Inner Left Pillar (Taller chiseled angle towards center) */}
          <path d="M 97 150 L 97 54 L 112 36 L 112 150 Z" fill={isLight ? '#AE793B' : '#F2DC92'} />

          {/* 3. Center Pinnacle Obelisk Tower (Highest point with pointed crown) */}
          <path d="M 117 150 L 117 24 L 120 12 L 123 24 L 123 150 Z" fill={isLight ? '#AE793B' : '#F2DC92'} />

          {/* 4. Inner Right Pillar (Symmetric chiseled angle) */}
          <path d="M 128 150 L 128 36 L 143 54 L 143 150 Z" fill={isLight ? '#AE793B' : '#F2DC92'} />

          {/* 5. Outer Right Pillar (Symmetric chiseled angle) */}
          <path d="M 149 150 L 149 54 L 164 72 L 164 150 Z" fill={isLight ? '#AE793B' : '#F2DC92'} />
        </g>

        {/* The Botanical Green Leaf inside the Archway */}
        <g>
          {/* Leaf Contour */}
          <path
            d="M 120 98 C 107 112 104 130 120 144 C 136 130 133 112 120 98 Z"
            fill={isLight ? '#4B7643' : '#99B17B'}
          />
          {/* Central Stem & Vein */}
          <path
            d="M 120 100 L 120 149"
            stroke="#4B7643"
            strokeWidth="1.8"
            strokeLinecap="round"
          />
        </g>

        {/* 3 Horizontal Plinth Foundation Bars */}
        <rect x="68" y="153" width="104" height="5.5" rx="0.5" fill={isLight ? '#AE793B' : '#F2DC92'} />
        <rect x="68" y="162.5" width="104" height="5.5" rx="0.5" fill={isLight ? '#AE793B' : '#F2DC92'} />
        <rect x="68" y="172" width="104" height="5.5" rx="0.5" fill={isLight ? '#AE793B' : '#F2DC92'} />
      </svg>
      )}

      {/* Brand Title: ESPLENDOR (flat solid color, no shadows or gradients) */}
      {!usePngLogo && showText && layout !== 'icon-only' && (
        <span
          className={`uppercase ${textStyle} leading-none ${
            isLight ? 'text-[#AE793B]' : 'text-[#F2DC92]'
          }`}
          style={{
            fontFamily: '"Baloo 2", "Poppins", sans-serif',
            fontWeight: 600,
            letterSpacing: '0.22em'
          }}
        >
          ESPLENDOR
        </span>
      )}
    </div>
  );
}
