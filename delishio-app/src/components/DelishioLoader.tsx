'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { DelishioWordmark } from '@/components/DelishioWordmark';

const MOTTOS = [
  { pre: 'Real food, ', highlight: 'real prices.' },
  { pre: 'Zero markups. ', highlight: 'Hot drops.' },
  { pre: 'Kitchens keep ', highlight: '~90%.' },
];

interface DelishioLoaderProps {
  message?: string;
}

export const DelishioLoader: React.FC<DelishioLoaderProps> = ({ message }) => {
  const [mottoIdx, setMottoIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setMottoIdx((prev) => (prev + 1) % MOTTOS.length);
    }, 1700);
    return () => clearInterval(id);
  }, []);

  const current = MOTTOS[mottoIdx];

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.18 }}
      role="status"
      aria-live="polite"
      aria-label="Loading Delishio"
      className="fixed inset-0 z-[80] bg-[#230C33] text-[#FAF8F5] flex flex-col items-center justify-center px-6 select-none overflow-hidden"
    >
      {/* Ambient Coral + Lime Radial Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle 220px at 50% 45%, rgba(255, 77, 61, 0.18), transparent 72%), radial-gradient(circle 180px at 50% 45%, rgba(198, 255, 51, 0.09), transparent 76%)',
        }}
      />

      {/* Orbital Progress Ring + Delishio Rider Sticker */}
      <div className="relative flex items-center justify-center w-44 h-44 sm:w-48 sm:h-48">
        {/* Subtle Dashed Track Ring */}
        <svg viewBox="0 0 180 180" className="absolute inset-0 w-full h-full">
          <circle
            cx="90"
            cy="90"
            r="82"
            fill="none"
            stroke="rgba(255, 255, 255, 0.08)"
            strokeWidth="3"
          />
          {[0, 45, 90, 135, 180, 225, 270, 315].map((deg) => (
            <line
              key={deg}
              x1="90"
              y1="10"
              x2="90"
              y2="16"
              stroke="rgba(255, 255, 255, 0.18)"
              strokeWidth="2.5"
              strokeLinecap="round"
              transform={`rotate(${deg} 90 90)`}
            />
          ))}
        </svg>

        {/* Spinning Coral-to-Lime Gradient Progress Arc */}
        <motion.svg
          viewBox="0 0 180 180"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.25, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 w-full h-full"
        >
          <defs>
            <linearGradient id="delishioArc" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#FF4D3D" />
              <stop offset="100%" stopColor="#C6FF33" />
            </linearGradient>
          </defs>
          <circle
            cx="90"
            cy="90"
            r="82"
            fill="none"
            stroke="url(#delishioArc)"
            strokeWidth="4.5"
            strokeLinecap="round"
            strokeDasharray="150 370"
          />
        </motion.svg>

        {/* Orbiting 4-Point Delishio Spark */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2.2, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 pointer-events-none"
        >
          <svg
            viewBox="0 0 24 24"
            className="w-3.5 h-3.5 text-[#C6FF33] mx-auto -mt-1 drop-shadow-[0_0_8px_rgba(198,255,51,0.8)]"
            fill="currentColor"
          >
            <path d="M12 0C13 9 15 11 24 12C15 13 13 15 12 24C11 15 9 13 0 12C9 11 11 9 12 0Z" />
          </svg>
        </motion.div>

        {/* Center Dark Plum Circle with Animated Scooter Rider */}
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#280C3D] border border-white/10 overflow-hidden shadow-[0_12px_40px_rgba(0,0,0,0.45)] flex items-center justify-center">
          <motion.img
            src="/images/delishio-loader-art.jpg"
            alt="Delishio express delivery"
            animate={{ y: [-2.5, 2.5, -2.5], rotate: [-1.5, 1.5, -1.5] }}
            transition={{ duration: 1.4, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-cover scale-105"
          />
        </div>
      </div>

      {/* Animated Crazy Delishio Motto */}
      <div className="mt-7 text-center min-h-[52px] flex flex-col items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={message ?? mottoIdx}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: 0.2 }}
            className="text-lg sm:text-xl font-extrabold tracking-[-0.03em] text-[#FAF8F5]"
          >
            {message ? (
              message
            ) : (
              <>
                {current.pre}
                <span className="text-[#C6FF33]">{current.highlight}</span>
              </>
            )}
          </motion.p>
        </AnimatePresence>

        <span className="mt-1.5 font-mono text-[10px] font-bold uppercase tracking-[0.18em] text-[#FF4D3D]">
          FAIR FOOD • ₹0 PLATFORM FEE
        </span>
      </div>

      {/* Subtle Anchored Wordmark */}
      <div className="absolute bottom-8 opacity-75">
        <DelishioWordmark variant="light" className="h-5 w-auto" />
      </div>
    </motion.div>
  );
};
