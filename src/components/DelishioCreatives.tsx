import React, { useId } from 'react';
import { motion } from 'framer-motion';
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

interface TrustHandshakeAnimationProps {
  badgeLabel?: string;
}

export const TrustHandshakeAnimation: React.FC<TrustHandshakeAnimationProps> = ({
  badgeLabel = 'Partnership Sealed',
}) => {
  return (
    <div className="flex flex-col items-center justify-center mb-3">
      <div className="relative flex items-center justify-center w-24 h-24">
        {/* Expanding Mint / Electric Lime Halo Ripple */}
        <motion.span
          initial={{ scale: 0.55, opacity: 0.85 }}
          animate={{ scale: 1.5, opacity: 0 }}
          transition={{ duration: 1.15, delay: 0.25, ease: 'easeOut' }}
          className="absolute inset-2 rounded-[26px] border-2 border-[#34D399]"
        />
        <motion.span
          initial={{ scale: 0.65, opacity: 0.7 }}
          animate={{ scale: 1.32, opacity: 0 }}
          transition={{ duration: 0.95, delay: 0.36, ease: 'easeOut' }}
          className="absolute inset-2 rounded-[26px] bg-delishio-lime/30"
        />

        {/* Layer 1: Electric Coral Color Sweep */}
        <motion.div
          initial={{ scale: 0.45, rotate: -18, opacity: 0 }}
          animate={{ scale: [0.45, 1.08, 0.92], rotate: [-18, 6, -4], opacity: [0, 1, 0.85] }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="absolute w-[74px] h-[74px] rounded-[20px] bg-[#FF4D3D] shadow-md"
        />

        {/* Layer 2: Electric Lime Color Sweep */}
        <motion.div
          initial={{ scale: 0.5, rotate: 16, opacity: 0 }}
          animate={{ scale: [0.5, 1.06, 0.95], rotate: [16, -5, 3], opacity: [0, 1, 0.9] }}
          transition={{ duration: 0.55, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
          className="absolute w-[74px] h-[74px] rounded-[20px] bg-[#B9F527] shadow-md"
        />

        {/* Layer 3: Final Deep Plum Squircle Locking In With Brand Logo */}
        <motion.div
          initial={{ scale: 0.55, opacity: 0 }}
          animate={{ scale: [0.55, 1.08, 1], opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.18, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-[74px] h-[74px] rounded-[20px] bg-[#230C33] border-[2px] border-delishio-lime/80 shadow-[0_14px_30px_rgba(35,12,51,0.34),0_0_24px_rgba(185,245,39,0.3)] flex items-center justify-center overflow-hidden"
        >
          <svg viewBox="0 0 64 64" className="w-[62px] h-[62px]" fill="none">
            {/* Animated Electric Coral "d" — Concentric notch aligned cleanly around the star without touching */}
            <motion.path
              fillRule="evenodd"
              clipRule="evenodd"
              d="M32.0 18.0H34.6C35.5 21.6 37.4 24.2 40.2 26.0V49.5H32.6V45.8C30.5 48.5 27.5 49.9 23.9 49.9C17.1 49.9 12.8 44.6 12.8 37.7C12.8 30.8 17.1 25.5 23.9 25.5C27.5 25.5 30.2 26.9 32.0 29.4V18.0ZM26.1 31.5C22.3 31.5 19.7 34.1 19.7 37.7C19.7 41.3 22.3 43.9 26.1 43.9C29.9 43.9 32.5 41.3 32.5 37.7C32.5 34.1 29.9 31.5 26.1 31.5Z"
              fill="#FF4D3D"
              initial={{ y: 14, scale: 0.72, opacity: 0 }}
              animate={{ y: 0, scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 260, damping: 18, delay: 0.28 }}
              style={{ transformOrigin: '27px 36px' }}
            />

            {/* Animated Electric Lime Sparkle Star Centered Concentrically in Pocket */}
            <motion.path
              d="M41.2 7.2C42.1 13.5 43.4 14.9 49.8 15.8C43.4 16.7 42.1 18.1 41.2 24.2C40.3 18.1 39.0 16.7 32.6 15.8C39.0 14.9 40.3 13.5 41.2 7.2Z"
              fill="#B9F527"
              initial={{ scale: 0, rotate: -55, opacity: 0 }}
              animate={{ scale: [0, 1.28, 1], rotate: [-55, 10, 0], opacity: 1 }}
              transition={{ duration: 0.5, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              style={{ transformOrigin: '41.2px 15.8px' }}
            />
          </svg>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.42 }}
        className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8FFF3] border border-[#34D399]/50 text-[#0F5132] text-[10px] font-mono uppercase tracking-wider font-extrabold"
      >
        <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
        <span>{badgeLabel}</span>
      </motion.div>
    </div>
  );
};
