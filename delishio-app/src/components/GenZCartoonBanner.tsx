'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, Sparkles } from 'lucide-react';

interface GenZCartoonBannerProps {
  onTapBanner?: () => void;
  notice?: string | null;
}

export const GenZCartoonBanner: React.FC<GenZCartoonBannerProps> = ({ onTapBanner, notice }) => {
  // Live ticking countdown in seconds (starts at 03:28:23 like flash promo)
  const [secondsLeft, setSecondsLeft] = useState(3 * 3600 + 28 * 60 + 23);

  useEffect(() => {
    const id = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 3 * 3600 + 28 * 60 + 23));
    }, 1000);
    return () => clearInterval(id);
  }, []);

  const hrs = String(Math.floor(secondsLeft / 3600)).padStart(2, '0');
  const mins = String(Math.floor((secondsLeft % 3600) / 60)).padStart(2, '0');
  const secs = String(secondsLeft % 60).padStart(2, '0');

  return (
    <div
      onClick={onTapBanner}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onTapBanner?.()}
      className="relative rounded-[26px] overflow-hidden cursor-pointer border border-white/[0.10] bg-gradient-to-b from-[#3A115A] via-[#2D0D46] to-[#230C33] px-3 py-5 shadow-[0_14px_40px_rgba(0,0,0,0.35)] select-none"
    >
      {/* Subtle Comic Halftone / Radial Glow Backdrop */}
      <div
        className="pointer-events-none absolute inset-0 opacity-65"
        style={{
          backgroundImage:
            'radial-gradient(rgba(198, 255, 51, 0.14) 1px, transparent 1px), radial-gradient(circle 180px at 50% 45%, rgba(255, 77, 61, 0.2), transparent 70%)',
          backgroundSize: '18px 18px, 100% 100%',
        }}
      />

      {/* Twinkling Cartoon Sparks */}
      <motion.span
        animate={{ scale: [0.85, 1.25, 0.85], rotate: [0, 15, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute top-3 left-[28%] text-[#C6FF33]"
      >
        <Sparkles size={13} />
      </motion.span>
      <motion.span
        animate={{ scale: [1.1, 0.8, 1.1], rotate: [0, -18, 0] }}
        transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute bottom-3 right-[27%] text-[#FF4D3D]"
      >
        <Sparkles size={12} />
      </motion.span>

      <div className="relative z-10 flex items-center justify-between gap-1.5">
        {/* LEFT: Animated Cartoon Sketchy Burger */}
        <motion.div
          animate={{ y: [-4, 4, -4], rotate: [-7, 2, -7] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[74px] h-[74px] sm:w-[88px] sm:h-[88px] flex-shrink-0 drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]"
        >
          <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
            {/* Motion doodle lines */}
            <path d="M12 36 L4 28 M18 22 L14 12" stroke="#C6FF33" strokeWidth="3.5" strokeLinecap="round" />
            {/* Top Sesame Bun */}
            <path
              d="M22 52 C22 25, 98 25, 98 52 Z"
              fill="#F59E0B"
              stroke="#190726"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            <path
              d="M32 39 C40 31, 60 29, 76 33"
              stroke="#FDE68A"
              strokeWidth="4"
              strokeLinecap="round"
            />
            {/* Sesame seeds */}
            <ellipse cx="45" cy="36" rx="3" ry="1.8" transform="rotate(-18 45 36)" fill="#FFFBEB" />
            <ellipse cx="64" cy="34" rx="3" ry="1.8" transform="rotate(14 64 34)" fill="#FFFBEB" />
            <ellipse cx="80" cy="41" rx="2.8" ry="1.6" transform="rotate(25 80 41)" fill="#FFFBEB" />

            {/* Sketchy Neon Lime Lettuce */}
            <path
              d="M17 55 Q27 47, 36 55 T56 55 T76 55 T96 55 Q104 55, 103 61 Q92 67, 81 61 T59 61 T37 61 T18 61 Z"
              fill="#C6FF33"
              stroke="#190726"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Tomato + Cheddar Slice */}
            <rect x="24" y="61" width="72" height="8" rx="4" fill="#FF4D3D" stroke="#190726" strokeWidth="4" />
            <path
              d="M20 67 H100 L92 78 L78 70 L60 81 L42 70 L28 76 Z"
              fill="#FACC15"
              stroke="#190726"
              strokeWidth="4"
              strokeLinejoin="round"
            />

            {/* Juicy Burger Patty */}
            <rect x="19" y="72" width="82" height="14" rx="7" fill="#5C2D18" stroke="#190726" strokeWidth="4.5" />
            {/* Bottom Bun */}
            <path
              d="M23 86 H97 C97 99, 86 104, 60 104 C34 104, 23 99, 23 86 Z"
              fill="#F59E0B"
              stroke="#190726"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
          </svg>
        </motion.div>

        {/* CENTER: Bold Energetic Gen-Z Offer & Live Timer */}
        <div className="flex-1 text-center px-1">
          <div className="inline-block px-2 py-0.5 rounded-full bg-[#FF4D3D] text-white font-mono text-[9px] font-black tracking-wider mb-1 shadow-coral-glow">
            ₹0 PLATFORM FEE
          </div>
          <h2 className="text-[26px] sm:text-[31px] font-black tracking-[-0.04em] leading-[0.95] text-[#FAF8F5] drop-shadow-[0_3px_0_#190726]">
            SAVE ₹160
          </h2>
          <p className="font-mono text-[10px] sm:text-[11px] font-extrabold tracking-wider text-[#C6FF33] mt-1">
            EXACT DINE-IN PRICES
          </p>

          {/* Countdown Timer Pill matching screenshot */}
          <div className="mt-2.5 inline-flex items-center rounded-full border border-white/25 bg-[#1B072A]/85 overflow-hidden text-[10px] font-mono">
            <span className="inline-flex items-center gap-1 px-2.5 py-1 bg-[#C6FF33] text-[#230C33] font-black">
              <Clock size={10} strokeWidth={2.8} />
              <span>Ends In</span>
            </span>
            <span className="px-2.5 py-1 font-extrabold text-[#FAF8F5] tabular-price tracking-tight">
              {hrs}:{mins}:{secs}
            </span>
          </div>

          {notice && (
            <div className="mt-1.5 font-mono text-[9px] font-bold text-[#C6FF33]">
              {notice}
            </div>
          )}
        </div>

        {/* RIGHT: Animated Cartoon Sketchy Pizza Slice */}
        <motion.div
          animate={{ y: [4, -4, 4], rotate: [8, -2, 8] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[74px] h-[74px] sm:w-[88px] sm:h-[88px] flex-shrink-0 drop-shadow-[0_10px_14px_rgba(0,0,0,0.45)]"
        >
          <svg viewBox="0 0 120 120" fill="none" className="w-full h-full">
            {/* Motion doodle lines */}
            <path d="M104 34 L113 26 M109 50 L117 48" stroke="#FF4D3D" strokeWidth="3.5" strokeLinecap="round" />
            {/* Pizza Crust */}
            <path
              d="M24 38 C45 18, 86 24, 102 48 C106 54, 98 62, 92 56 C78 39, 48 34, 31 48 C25 52, 18 44, 24 38 Z"
              fill="#F59E0B"
              stroke="#190726"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Cheesy Triangle Body */}
            <path
              d="M31 47 C49 36, 78 41, 92 55 L40 105 Z"
              fill="#FACC15"
              stroke="#190726"
              strokeWidth="4.5"
              strokeLinejoin="round"
            />
            {/* Stretchy Cheese Drip */}
            <path
              d="M57 88 C62 96, 56 105, 51 94 Z"
              fill="#FACC15"
              stroke="#190726"
              strokeWidth="3.5"
            />
            {/* Electric Coral Pepperonis */}
            <circle cx="53" cy="56" r="8" fill="#FF4D3D" stroke="#190726" strokeWidth="3.5" />
            <circle cx="74" cy="60" r="7" fill="#FF4D3D" stroke="#190726" strokeWidth="3.5" />
            <circle cx="52" cy="79" r="6.5" fill="#FF4D3D" stroke="#190726" strokeWidth="3.5" />
            {/* Sketchy basil leaf */}
            <ellipse cx="64" cy="70" rx="5" ry="2.8" transform="rotate(-30 64 70)" fill="#C6FF33" stroke="#190726" strokeWidth="2.5" />
          </svg>
        </motion.div>
      </div>
    </div>
  );
};
