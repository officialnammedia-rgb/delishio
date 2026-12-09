'use client';

import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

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
      {/* Subtle Studio Glow */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            'radial-gradient(circle 200px at 50% 46%, rgba(255, 77, 61, 0.12), transparent 72%)',
        }}
      />

      {/* Minimalist Studio 3D Cloche inside Clean Orbital Arc */}
      <div className="relative flex items-center justify-center w-44 h-44 sm:w-48 sm:h-48">
        <svg viewBox="0 0 180 180" className="absolute inset-0 w-full h-full">
          <circle
            cx="90"
            cy="90"
            r="84"
            fill="none"
            stroke="rgba(255, 255, 255, 0.06)"
            strokeWidth="2.5"
          />
        </svg>

        {/* Smooth Precision Coral-to-Lime Sweep Arc */}
        <motion.svg
          viewBox="0 0 180 180"
          animate={{ rotate: 360 }}
          transition={{ duration: 1.3, repeat: Infinity, ease: 'linear' }}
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
            r="84"
            fill="none"
            stroke="url(#delishioArc)"
            strokeWidth="3.2"
            strokeLinecap="round"
            strokeDasharray="125 405"
          />
        </motion.svg>

        {/* Floating Minimalist Cloche Icon */}
        <div className="relative w-36 h-36 sm:w-40 sm:h-40 rounded-full bg-[#230C33] overflow-hidden flex items-center justify-center">
          <motion.img
            src="/images/delishio-loader-cloche.jpg"
            alt="Delishio"
            animate={{ y: [-3, 3, -3] }}
            transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
            className="w-full h-full object-cover scale-110"
          />
        </div>
      </div>

      {/* Single Clean Delishio Motto Directly Beneath */}
      <div className="mt-6 text-center min-h-[32px] flex items-center justify-center">
        <AnimatePresence mode="wait">
          <motion.p
            key={message ?? mottoIdx}
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -5 }}
            transition={{ duration: 0.2 }}
            className="text-base sm:text-lg font-extrabold tracking-[-0.03em] text-[#FAF8F5]"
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
      </div>
    </motion.div>
  );
};
