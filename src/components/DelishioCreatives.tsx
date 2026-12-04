import React, { useId } from 'react';
import { DelishioLogo } from './DelishioLogo';

interface RoundSealStickerProps {
  topText?: string;
  bottomText?: string;
  centerLabel?: string;
  showWordmark?: boolean;
  tone?: 'lime' | 'coral' | 'plum';
  size?: 'sm' | 'md' | 'lg';
  rotate?: boolean;
  className?: string;
}

const SIZE_MAP = {
  sm: 'w-28 h-28',
  md: 'w-36 h-36 sm:w-40 sm:h-40',
  lg: 'w-44 h-44 sm:w-48 sm:h-48',
};

const TONE_MAP = {
  lime: {
    bg: '#B9F527',
    ink: '#230C33',
    star: '#FF4D3D',
    ring: '#230C33',
  },
  coral: {
    bg: '#FF4D3D',
    ink: '#230C33',
    star: '#B9F527',
    ring: '#230C33',
  },
  plum: {
    bg: '#230C33',
    ink: '#FFFFFF',
    star: '#B9F527',
    ring: '#FF4D3D',
  },
};

export const RoundSealSticker: React.FC<RoundSealStickerProps> = ({
  topText = 'Order us on',
  bottomText = 'Same Menu Price • ₹0 Platform Fee',
  centerLabel,
  showWordmark = true,
  tone = 'lime',
  size = 'md',
  rotate = false,
  className = '',
}) => {
  const uid = useId().replace(/:/g, '');
  const palette = TONE_MAP[tone];

  return (
    <div
      className={`relative inline-flex items-center justify-center rounded-full select-none studio-shadow ${SIZE_MAP[size]} ${className}`}
      style={{ backgroundColor: palette.bg }}
      aria-hidden={!centerLabel}
    >
      <svg
        viewBox="0 0 200 200"
        className={`w-full h-full ${rotate ? 'animate-spin-slow' : ''}`}
      >
        <defs>
          <path id={`top-${uid}`} d="M 32,100 A 68,68 0 1,1 168,100" />
          <path id={`bot-${uid}`} d="M 24,104 A 76,76 0 0,0 176,104" />
        </defs>

        {/* Inner Brand Ring */}
        <circle
          cx="100"
          cy="100"
          r="46"
          fill="none"
          stroke={palette.ring}
          strokeWidth="12"
        />

        {/* Top Curved Stamp */}
        <text
          fill={palette.ink}
          fontSize="16"
          fontWeight="800"
          fontFamily="Plus Jakarta Sans, sans-serif"
          letterSpacing="-0.01em"
        >
          <textPath href={`#top-${uid}`} startOffset="50%" textAnchor="middle">
            {topText}
          </textPath>
        </text>

        {/* Bottom Curved Stamp */}
        <text
          fill={palette.ink}
          fontSize="10.2"
          fontWeight="800"
          fontFamily="JetBrains Mono, monospace"
          letterSpacing="0.02em"
        >
          <textPath href={`#bot-${uid}`} startOffset="50%" textAnchor="middle">
            {bottomText}
          </textPath>
        </text>

        {/* Twin Accent Sparkles */}
        <path
          d="M27 93 L29.2 98.5 L34.8 100.7 L29.2 102.9 L27 108.4 L24.8 102.9 L19.2 100.7 L24.8 98.5 Z"
          fill={palette.star}
        />
        <path
          d="M173 93 L175.2 98.5 L180.8 100.7 L175.2 102.9 L173 108.4 L170.8 102.9 L165.2 100.7 L170.8 98.5 Z"
          fill={palette.star}
        />
      </svg>

      {/* Center Cutout Label or Wordmark */}
      <div
        className="absolute inset-0 flex flex-col items-center justify-center pointer-events-none px-4"
      >
        <div
          className="px-2.5 py-0.5 rounded-full"
          style={{ backgroundColor: palette.bg }}
        >
          {showWordmark ? (
            <DelishioLogo
              variant={tone === 'plum' ? 'light' : 'dark'}
              className="h-4 sm:h-5 w-auto"
            />
          ) : (
            <span
              className="font-black text-base sm:text-lg tracking-tight"
              style={{ color: palette.ink }}
            >
              {centerLabel}
            </span>
          )}
        </div>
      </div>
    </div>
  );
};

interface AcrylicStandPropProps {
  kicker?: string;
  headline?: string;
  children?: React.ReactNode;
  className?: string;
}

export const AcrylicStandProp: React.FC<AcrylicStandPropProps> = ({
  kicker,
  headline,
  children,
  className = '',
}) => {
  return (
    <div
      className={`relative rounded-2xl bg-[#FF4D3D] text-[#230C33] studio-shadow-coral border border-white/25 overflow-hidden ${className}`}
    >
      {/* Top Acrylic Matte Face */}
      <div className="p-4 sm:p-5 bg-gradient-to-br from-[#FF5E4F] via-[#FF4D3D] to-[#E63929]">
        {kicker && (
          <div className="text-[10px] font-mono font-bold uppercase tracking-widest text-[#230C33]/80 mb-1">
            {kicker}
          </div>
        )}
        {headline && (
          <div className="text-lg sm:text-xl font-black tracking-tight text-[#230C33] leading-tight">
            {headline}
          </div>
        )}
        {children}
      </div>

      {/* Folded Acrylic Tabletop Lip with Deep Plum Delishio Wordmark */}
      <div className="px-4 sm:px-5 py-2.5 bg-gradient-to-b from-[#FF6556] to-[#F44332] border-t border-white/35 flex items-center justify-between shadow-[inset_0_2px_4px_rgba(255,255,255,0.3)]">
        <DelishioLogo variant="dark" className="h-4 sm:h-5 w-auto" />
        <span className="text-[9px] font-mono font-extrabold uppercase tracking-widest text-[#230C33]/85">
          Partner Kit
        </span>
      </div>
    </div>
  );
};
