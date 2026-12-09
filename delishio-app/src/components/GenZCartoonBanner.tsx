'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const GenZCartoonBanner: React.FC = () => {
  return (
    <div className="relative rounded-[26px] overflow-hidden border border-white/[0.10] bg-gradient-to-br from-[#3C115D] via-[#2B0C43] to-[#210931] px-2.5 sm:px-4 py-5 shadow-[0_14px_36px_rgba(0,0,0,0.38)] select-none">
      {/* Subtle Dual Ambient Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            'radial-gradient(circle 140px at 14% 55%, rgba(255, 77, 61, 0.22), transparent 70%), radial-gradient(circle 140px at 86% 50%, rgba(198, 255, 51, 0.14), transparent 70%)',
        }}
      />

      {/* Clutter-Free Row: Burger Sticker + Center Fair Price Copy + Pizza Sticker */}
      <div className="relative z-10 flex items-center justify-between gap-1.5 sm:gap-2">
        {/* LEFT: Animated Burger Sticker */}
        <motion.div
          animate={{ y: [-4, 4, -4], rotate: [-5, 3, -5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[68px] h-[68px] min-[390px]:w-[76px] min-[390px]:h-[76px] sm:w-[92px] sm:h-[92px] flex-shrink-0 flex items-center justify-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
        >
          <img
            src="/images/banner-burger-art.png"
            alt="Fair-priced smash burger illustration"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* CENTER: Minimalist Headline + Self-Fitting Electric Lime Pill */}
        <div className="flex-1 min-w-0 text-center flex flex-col items-center justify-center">
          <h2 className="text-[20px] min-[390px]:text-[22px] sm:text-[27px] font-black tracking-[-0.04em] leading-[1.0] text-[#FAF8F5] drop-shadow-[0_3px_0_#160521]">
            PAY REAL <br /> MENU PRICE
          </h2>

          <div className="mt-2.5 inline-flex items-center justify-center w-fit max-w-full px-3 py-1 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[8.5px] min-[390px]:text-[9.5px] sm:text-[10.5px] font-black tracking-[-0.03em] shadow-lime-glow whitespace-nowrap">
            ₹0 FEES • ~90% TO KITCHENS
          </div>
        </div>

        {/* RIGHT: Animated Pizza Sticker */}
        <motion.div
          animate={{ y: [4, -4, 4], rotate: [6, -3, 6] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[68px] h-[68px] min-[390px]:w-[76px] min-[390px]:h-[76px] sm:w-[92px] sm:h-[92px] flex-shrink-0 flex items-center justify-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.45)]"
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
