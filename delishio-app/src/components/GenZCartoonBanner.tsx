'use client';

import React from 'react';
import { motion } from 'framer-motion';

interface GenZCartoonBannerProps {
  onTapBanner?: () => void;
  notice?: string | null;
}

export const GenZCartoonBanner: React.FC<GenZCartoonBannerProps> = ({ onTapBanner, notice }) => {
  return (
    <div
      onClick={onTapBanner}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => e.key === 'Enter' && onTapBanner?.()}
      className="relative rounded-[26px] overflow-hidden cursor-pointer border border-white/[0.10] bg-gradient-to-br from-[#3C115D] via-[#2B0C43] to-[#210931] px-3 sm:px-4 py-5 shadow-[0_14px_36px_rgba(0,0,0,0.38)] select-none"
    >
      {/* Subtle Dual Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle 140px at 14% 55%, rgba(255, 77, 61, 0.22), transparent 70%), radial-gradient(circle 140px at 86% 50%, rgba(198, 255, 51, 0.14), transparent 70%)',
        }}
      />

      {/* Clutter-Free Row: Burger Sticker + Center Fair Price Copy + Pizza Sticker */}
      <div className="relative z-10 flex items-center justify-between gap-2">
        {/* LEFT: Animated Burger Sticker */}
        <motion.div
          animate={{ y: [-4, 4, -4], rotate: [-5, 3, -5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[78px] h-[78px] sm:w-[96px] sm:h-[96px] flex-shrink-0 flex items-center justify-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
        >
          <img
            src="/images/banner-burger-art.png"
            alt="Fair-priced smash burger illustration"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* CENTER: Pure Minimalist Headline & Fair Price Tagline */}
        <div className="flex-1 min-w-0 text-center px-1">
          <h2 className="text-[22px] sm:text-[28px] font-black tracking-[-0.04em] leading-[1.0] text-[#FAF8F5] drop-shadow-[0_3px_0_#160521]">
            PAY REAL <br /> MENU PRICE
          </h2>

          <p className="font-mono text-[10px] sm:text-[11px] font-bold text-[#C6FF33] mt-2 tracking-tight">
            ₹0 Fees • ~90% to Kitchens
          </p>

          {notice && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 font-mono text-[9px] font-bold text-[#FF4D3D]"
            >
              {notice}
            </motion.div>
          )}
        </div>

        {/* RIGHT: Animated Pizza Sticker */}
        <motion.div
          animate={{ y: [4, -4, 4], rotate: [6, -3, 6] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[78px] h-[78px] sm:w-[96px] sm:h-[96px] flex-shrink-0 flex items-center justify-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
        >
          <img
            src="/images/banner-pizza-art.png"
            alt="Fair-priced cheesy pizza slice illustration"
            className="w-full h-full object-contain"
          />
        </motion.div>
      </div>
    </div>
  );
};
