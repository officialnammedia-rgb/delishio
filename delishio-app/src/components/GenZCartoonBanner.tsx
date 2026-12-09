'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { Clock, ShieldCheck, Sparkles } from 'lucide-react';

interface GenZCartoonBannerProps {
  onTapBanner?: () => void;
  notice?: string | null;
}

export const GenZCartoonBanner: React.FC<GenZCartoonBannerProps> = ({ onTapBanner, notice }) => {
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
      className="relative rounded-[26px] overflow-hidden cursor-pointer border border-white/[0.12] bg-gradient-to-br from-[#3C115D] via-[#2B0C43] to-[#210931] px-2.5 sm:px-4 py-4 shadow-[0_16px_42px_rgba(0,0,0,0.42)] select-none"
    >
      {/* Subtle Comic Halftone + Dual Spotlight Glow */}
      <div
        className="pointer-events-none absolute inset-0 opacity-75"
        style={{
          backgroundImage:
            'radial-gradient(rgba(198, 255, 51, 0.14) 1px, transparent 1px), radial-gradient(circle 140px at 14% 55%, rgba(255, 77, 61, 0.24), transparent 70%), radial-gradient(circle 140px at 86% 50%, rgba(198, 255, 51, 0.14), transparent 70%)',
          backgroundSize: '18px 18px, 100% 100%, 100% 100%',
        }}
      />

      {/* Top Centered Why-Us Eyebrow Strip */}
      <div className="relative z-10 flex justify-center mb-2">
        <span className="inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] sm:text-[10px] font-black tracking-tight shadow-lime-glow">
          <ShieldCheck size={11} strokeWidth={2.6} />
          <span>FAIR PRICE • ₹0 PLATFORM FEE • ~90% TO KITCHENS</span>
        </span>
      </div>

      {/* Main Hero Row: Burger Sticker + Center Fair-Price Statement + Pizza Sticker */}
      <div className="relative z-10 flex items-center justify-between gap-1">
        {/* LEFT: Animated Custom Burger Sticker Art */}
        <motion.div
          animate={{ y: [-4, 4, -4], rotate: [-5, 3, -5] }}
          transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[82px] h-[82px] sm:w-[98px] sm:h-[98px] flex-shrink-0 flex items-center justify-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)]"
        >
          <img
            src="/images/banner-burger-art.png"
            alt="Fair-priced smash burger illustration"
            className="w-full h-full object-contain"
          />
        </motion.div>

        {/* CENTER: Bold Value Prop + Why Delishio Tagline + Live Flash Timer */}
        <div className="flex-1 min-w-0 text-center px-1">
          <div className="text-[10px] font-mono font-extrabold tracking-widest text-[#FF4D3D] uppercase">
            NO MARKUPS • NO SURGE
          </div>

          <h2 className="text-[22px] sm:text-[28px] font-black tracking-[-0.04em] leading-[0.98] text-[#FAF8F5] drop-shadow-[0_3px_0_#160521] mt-0.5">
            PAY REAL <br className="sm:hidden" /> MENU PRICE
          </h2>

          <p className="text-[10px] sm:text-[11px] font-semibold text-white/80 leading-tight mt-1.5 max-w-[195px] mx-auto">
            Same as dine-in rates. Zero app loot — save up to{' '}
            <span className="text-[#C6FF33] font-mono font-black">₹160/order</span>.
          </p>

          {/* Countdown Pill + Quick Code */}
          <div className="mt-2.5 inline-flex items-center rounded-full border border-white/20 bg-[#180626]/90 overflow-hidden text-[9px] sm:text-[10px] font-mono">
            <span className="inline-flex items-center gap-1 px-2 py-1 bg-[#FF4D3D] text-white font-black">
              <Clock size={9} strokeWidth={2.8} />
              <span>ZEROFEES</span>
            </span>
            <span className="px-2 py-1 font-extrabold text-[#C6FF33] tabular-price tracking-tight">
              {hrs}:{mins}:{secs}
            </span>
          </div>

          {notice && (
            <motion.div
              initial={{ opacity: 0, y: 4 }}
              animate={{ opacity: 1, y: 0 }}
              className="mt-1.5 inline-flex items-center gap-1 font-mono text-[9px] font-bold text-[#C6FF33]"
            >
              <Sparkles size={10} /> {notice}
            </motion.div>
          )}
        </div>

        {/* RIGHT: Animated Custom Pizza Sticker Art */}
        <motion.div
          animate={{ y: [4, -4, 4], rotate: [6, -3, 6] }}
          transition={{ duration: 3.6, repeat: Infinity, ease: 'easeInOut' }}
          className="w-[82px] h-[82px] sm:w-[98px] sm:h-[98px] flex-shrink-0 flex items-center justify-center drop-shadow-[0_12px_18px_rgba(0,0,0,0.5)]"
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
