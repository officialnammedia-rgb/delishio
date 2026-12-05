'use client';

import React from 'react';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { ArrowRight, Store, Sparkles } from 'lucide-react';
import { DelishioWordmark } from '@/components/DelishioWordmark';
import { useDelishio } from '@/context/DelishioContext';

export default function WelcomeScreen() {
  const router = useRouter();
  const { location, openPartnerModal } = useDelishio();

  const enterMarketplace = () => {
    router.push('/marketplace');
  };

  return (
    <main className="relative h-[100dvh] max-h-[100dvh] w-full bg-[#230C33] text-[#FAF8F5] flex flex-col justify-between px-5 pt-[max(1rem,env(safe-area-inset-top))] pb-[max(1rem,env(safe-area-inset-bottom))] overflow-hidden select-none">
      {/* Subtle Ambient Deep Plum + Coral Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle 280px at 50% 42%, rgba(255, 77, 61, 0.14), transparent 72%), radial-gradient(circle 220px at 80% 14%, rgba(198, 255, 51, 0.08), transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-sm mx-auto h-full flex flex-col justify-between">
        {/* Clean Minimal Top Bar */}
        <header className="flex items-center justify-between gap-2 flex-shrink-0 pt-1">
          <DelishioWordmark variant="light" className="h-6 w-auto" />

          <button
            type="button"
            onClick={openPartnerModal}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-[#2F1342] border border-white/[0.08] text-[11px] font-semibold text-[#FAF8F5] hover:border-[#FF4D3D] transition-colors active:scale-95"
          >
            <Store size={12} className="text-[#FF4D3D]" />
            <span>For Restaurants</span>
            <span className="px-1.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-extrabold">
              10–12%
            </span>
          </button>
        </header>

        {/* Centerpiece Circle + Floating Food & Badges (fits comfortably inside 100dvh) */}
        <section className="flex flex-col items-center justify-center text-center my-auto min-h-0">
          <div className="relative flex items-center justify-center w-[240px] h-[240px] sm:w-[276px] sm:h-[276px] mb-4 sm:mb-6">
            {/* Soft Pulsing Outer Aura Ring */}
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-2 rounded-full border border-[#FF4D3D]/35 bg-[#FF4D3D]/10 blur-[2px] pointer-events-none"
            />

            {/* Main Circular Delivery Art */}
            <motion.div
              initial={{ scale: 0.88, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 210, damping: 22 }}
              className="relative z-10 w-[196px] h-[196px] sm:w-[232px] sm:h-[232px] rounded-full bg-[#FF4D3D] overflow-hidden shadow-[0_20px_50px_rgba(255,77,61,0.34)] ring-2 ring-white/10"
            >
              <img
                src="/images/welcome-delivery.jpg"
                alt="Delishio direct doorstep food delivery"
                className="w-full h-full object-cover scale-[1.02]"
              />
            </motion.div>

            {/* Floating Food 1 — Top-Left Smash Burger */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [-4, 4, -4],
                rotate: [-7, -2, -7],
              }}
              transition={{
                opacity: { duration: 0.4, delay: 0.12 },
                scale: { duration: 0.4, delay: 0.12 },
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute top-2 left-0 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#2F1342] p-1 border border-white/15 shadow-xl pointer-events-none"
            >
              <img
                src="/images/smash-burger-hero.jpg"
                alt="Gourmet burger"
                className="w-full h-full rounded-xl object-cover"
              />
            </motion.div>

            {/* Floating Badge 1 — Top-Right Electric Lime ₹0 FEE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [4, -5, 4],
                rotate: [5, 1, 5],
              }}
              transition={{
                opacity: { duration: 0.4, delay: 0.18 },
                scale: { duration: 0.4, delay: 0.18 },
                y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute top-4 -right-1 z-20 px-2.5 py-1 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black shadow-lime-glow flex items-center gap-1 pointer-events-none"
            >
              <Sparkles size={10} />
              <span>₹0 FEE</span>
            </motion.div>

            {/* Floating Badge 2 — Bottom-Left REAL MENU PRICE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [4, -4, 4],
                rotate: [-4, -1, -4],
              }}
              transition={{
                opacity: { duration: 0.4, delay: 0.24 },
                scale: { duration: 0.4, delay: 0.24 },
                y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute bottom-4 -left-1 z-20 px-2.5 py-1 rounded-xl bg-[#2F1342]/95 backdrop-blur-md border border-white/15 text-[#FAF8F5] font-mono text-[9px] font-extrabold shadow-xl pointer-events-none"
            >
              REAL MENU PRICE
            </motion.div>

            {/* Floating Food 2 — Bottom-Right Dessert / Sliders */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [-4, 5, -4],
                rotate: [8, 3, 8],
              }}
              transition={{
                opacity: { duration: 0.4, delay: 0.3 },
                scale: { duration: 0.4, delay: 0.3 },
                y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute bottom-2 right-0 z-20 w-12 h-12 sm:w-14 sm:h-14 rounded-2xl bg-[#2F1342] p-1 border border-white/15 shadow-xl pointer-events-none"
            >
              <img
                src="/images/buns-bakes.jpg"
                alt="Fresh baked sliders"
                className="w-full h-full rounded-xl object-cover"
              />
            </motion.div>

            {/* Tiny Twinkling Brand 4-Point Sparkles */}
            <motion.svg
              viewBox="0 0 24 24"
              animate={{ scale: [0.85, 1.2, 0.85], rotate: [0, 20, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1 left-20 w-3.5 h-3.5 text-[#C6FF33] z-20 pointer-events-none"
              fill="currentColor"
            >
              <path d="M12 0C13 9 15 11 24 12C15 13 13 15 12 24C11 15 9 13 0 12C9 11 11 9 12 0Z" />
            </motion.svg>

            <motion.svg
              viewBox="0 0 24 24"
              animate={{ scale: [1.1, 0.8, 1.1], rotate: [0, -25, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 -right-2 w-3 h-3 text-[#FF4D3D] z-20 pointer-events-none"
              fill="currentColor"
            >
              <path d="M12 0C13 9 15 11 24 12C15 13 13 15 12 24C11 15 9 13 0 12C9 11 11 9 12 0Z" />
            </motion.svg>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
            className="text-[28px] sm:text-[34px] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#FAF8F5]"
          >
            Fair Food Delivery <br />
            at Your Door
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.16 }}
            className="mt-2.5 text-xs sm:text-sm text-white/65 max-w-[272px] leading-relaxed"
          >
            Dine-in prices with <span className="text-[#C6FF33] font-semibold">₹0 platform fees</span> for you, and flat 10–12% rates for local kitchens.
          </motion.p>
        </section>

        {/* Bottom Focused CTA */}
        <footer className="space-y-2.5 flex-shrink-0 pb-1">
          <motion.button
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.22 }}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={enterMarketplace}
            className="w-full py-3.5 sm:py-4 px-6 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-extrabold text-[15px] sm:text-base tracking-tight flex items-center justify-center gap-2.5 shadow-coral-glow transition-colors"
          >
            <span>Get Started</span>
            <ArrowRight size={18} />
          </motion.button>

          <div className="text-center font-mono text-[10px] text-white/45">
            Live in {location}
          </div>
        </footer>
      </div>
    </main>
  );
}
