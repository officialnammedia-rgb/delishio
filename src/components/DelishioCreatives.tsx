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
        {/* Expanding Mint/Lime Ripple Rings */}
        <motion.span
          initial={{ scale: 0.6, opacity: 0.8 }}
          animate={{ scale: 1.45, opacity: 0 }}
          transition={{ duration: 1.25, ease: 'easeOut', repeat: 1 }}
          className="absolute inset-1 rounded-full border-2 border-[#34D399]"
        />
        <motion.span
          initial={{ scale: 0.7, opacity: 0.7 }}
          animate={{ scale: 1.25, opacity: 0 }}
          transition={{ duration: 1.0, delay: 0.25, ease: 'easeOut' }}
          className="absolute inset-2 rounded-full bg-delishio-lime/30"
        />

        {/* Core Deep Plum Crest with Animated Dual-Hand Clasp */}
        <motion.div
          initial={{ scale: 0.72, opacity: 0 }}
          animate={{ scale: [0.72, 1.06, 1], opacity: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-10 w-[76px] h-[76px] rounded-full bg-[#230C33] border-[2.5px] border-delishio-lime shadow-[0_12px_28px_rgba(35,12,51,0.35),0_0_22px_rgba(185,245,39,0.35)] flex items-center justify-center overflow-hidden"
        >
          <svg viewBox="0 0 80 80" className="w-16 h-16" fill="none">
            {/* Left Sleeve + Hand (Electric Coral — Delishio) sliding in */}
            <motion.g
              initial={{ x: -16, y: 6, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.1 }}
            >
              <path
                d="M8 46L22 33C24.5 30.8 28 30.6 31 32.5L40 38.5L35 45.5L26 40L15 52L8 46Z"
                fill="#FF4D3D"
              />
              <path
                d="M32 39.5L41.5 34.5C43.5 33.4 45.8 34.2 46.8 36C47.7 37.8 47 40 45.2 41L36 46L32 39.5Z"
                fill="#FF8375"
              />
            </motion.g>

            {/* Right Sleeve + Hand (Electric Lime/Mint — Partner/Diner) sliding in */}
            <motion.g
              initial={{ x: 16, y: 6, opacity: 0 }}
              animate={{ x: 0, y: 0, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 220, damping: 18, delay: 0.1 }}
            >
              <path
                d="M72 46L58 33C55.5 30.8 52 30.6 49 32.5L36 40.5L40.5 47.5L54 40L65 52L72 46Z"
                fill="#B9F527"
              />
              {/* Clasped Fingers */}
              <path
                d="M34 45.5C32.5 46.5 32.2 48.5 33.4 49.8C34.5 51 36.4 51.1 37.8 50L44.5 44.5L40.5 40.5L34 45.5Z"
                fill="#34D399"
              />
              <path
                d="M39 49.5C37.8 50.6 37.9 52.5 39.2 53.5C40.4 54.4 42.1 54.2 43.2 53.1L48 48.2L44.5 44.8L39 49.5Z"
                fill="#34D399"
              />
            </motion.g>

            {/* Trust Sparkle Crown Appearing at Moment of Clasp */}
            <motion.path
              d="M40 13L42 20L49 22L42 24L40 31L38 24L31 22L38 20L40 13Z"
              fill="#B9F527"
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: [0, 1.3, 1], opacity: 1 }}
              transition={{ duration: 0.45, delay: 0.32, ease: 'easeOut' }}
              style={{ transformOrigin: '40px 22px' }}
            />
          </svg>
        </motion.div>
      </div>

      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="mt-1 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#E8FFF3] border border-[#34D399]/50 text-[#0F5132] text-[10px] font-mono uppercase tracking-wider font-extrabold"
      >
        <span className="w-2 h-2 rounded-full bg-[#10B981] animate-pulse" />
        <span>{badgeLabel}</span>
      </motion.div>
    </div>
  );
};
