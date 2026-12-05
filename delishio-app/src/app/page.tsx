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
    <main className="relative min-h-[100dvh] w-full bg-[#230C33] text-[#FAF8F5] flex flex-col items-center justify-between px-5 py-6 sm:py-9 overflow-hidden">
      {/* Subtle Ambient Deep Plum + Coral Glow */}
      <div
        className="pointer-events-none fixed inset-0 z-0"
        style={{
          background:
            'radial-gradient(circle 320px at 50% 40%, rgba(255, 77, 61, 0.14), transparent 72%), radial-gradient(circle 260px at 80% 14%, rgba(198, 255, 51, 0.08), transparent 70%)',
        }}
      />

      <div className="relative z-10 w-full max-w-sm mx-auto flex-1 flex flex-col justify-between">
        {/* Clean Minimal Top Bar */}
        <header className="flex items-center justify-between gap-3">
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

        {/* Centerpiece Uncluttered Illustration Circle + Floating Food & Badges */}
        <section className="my-auto flex flex-col items-center text-center pt-4 pb-2">
          <div className="relative flex items-center justify-center w-[276px] h-[276px] sm:w-[304px] sm:h-[304px] mb-8">
            {/* Soft Pulsing Outer Aura Ring */}
            <motion.div
              animate={{ scale: [1, 1.05, 1], opacity: [0.35, 0.55, 0.35] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute inset-2 rounded-full border border-[#FF4D3D]/35 bg-[#FF4D3D]/10 blur-[2px] pointer-events-none"
            />

            {/* Main Circular Delivery Art (Full-res 804x804 Retina sharp inside CSS circle clip) */}
            <motion.div
              initial={{ scale: 0.85, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ type: 'spring', stiffness: 200, damping: 20 }}
              className="relative z-10 w-[236px] h-[236px] sm:w-[260px] sm:h-[260px] rounded-full bg-[#FF4D3D] overflow-hidden shadow-[0_24px_60px_rgba(255,77,61,0.32)] ring-2 ring-white/10"
            >
              <img
                src="/images/welcome-delivery.jpg"
                alt="Delishio direct doorstep food delivery"
                className="w-full h-full object-cover scale-[1.02]"
              />
            </motion.div>

            {/* Floating Food 1 — Top-Left Smash Burger Bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, x: -12 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
                y: [-5, 5, -5],
                rotate: [-8, -3, -8],
              }}
              transition={{
                opacity: { duration: 0.4, delay: 0.15 },
                scale: { duration: 0.4, delay: 0.15 },
                y: { duration: 4.2, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 5.5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute top-3 -left-2 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#2F1342] p-1 border border-white/15 shadow-xl pointer-events-none"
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
                y: [4, -6, 4],
                rotate: [6, 2, 6],
              }}
              transition={{
                opacity: { duration: 0.4, delay: 0.22 },
                scale: { duration: 0.4, delay: 0.22 },
                y: { duration: 3.8, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 5, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute top-5 -right-2 z-20 px-3 py-1.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[11px] font-black shadow-lime-glow flex items-center gap-1 pointer-events-none"
            >
              <Sparkles size={11} />
              <span>₹0 FEE</span>
            </motion.div>

            {/* Floating Badge 2 — Bottom-Left Dark Aubergine REAL MENU PRICE */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7 }}
              animate={{
                opacity: 1,
                scale: 1,
                y: [5, -4, 5],
                rotate: [-5, -2, -5],
              }}
              transition={{
                opacity: { duration: 0.4, delay: 0.28 },
                scale: { duration: 0.4, delay: 0.28 },
                y: { duration: 4.6, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 6, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute bottom-6 -left-3 z-20 px-3 py-1.5 rounded-2xl bg-[#2F1342]/95 backdrop-blur-md border border-white/15 text-[#FAF8F5] font-mono text-[10px] font-extrabold shadow-xl pointer-events-none"
            >
              REAL MENU PRICE
            </motion.div>

            {/* Floating Food 2 — Bottom-Right Biryani / Buns Bubble */}
            <motion.div
              initial={{ opacity: 0, scale: 0.7, x: 12 }}
              animate={{
                opacity: 1,
                scale: 1,
                x: 0,
                y: [-4, 6, -4],
                rotate: [9, 4, 9],
              }}
              transition={{
                opacity: { duration: 0.4, delay: 0.34 },
                scale: { duration: 0.4, delay: 0.34 },
                y: { duration: 4.4, repeat: Infinity, ease: 'easeInOut' },
                rotate: { duration: 5.8, repeat: Infinity, ease: 'easeInOut' },
              }}
              className="absolute bottom-3 -right-2 z-20 w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-[#2F1342] p-1 border border-white/15 shadow-xl pointer-events-none"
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
              animate={{ scale: [0.8, 1.2, 0.8], rotate: [0, 20, 0] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute -top-1 left-24 w-4 h-4 text-[#C6FF33] z-20 pointer-events-none"
              fill="currentColor"
            >
              <path d="M12 0C13 9 15 11 24 12C15 13 13 15 12 24C11 15 9 13 0 12C9 11 11 9 12 0Z" />
            </motion.svg>

            <motion.svg
              viewBox="0 0 24 24"
              animate={{ scale: [1.1, 0.75, 1.1], rotate: [0, -25, 0] }}
              transition={{ duration: 3.4, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-1/2 -right-4 w-3.5 h-3.5 text-[#FF4D3D] z-20 pointer-events-none"
              fill="currentColor"
            >
              <path d="M12 0C13 9 15 11 24 12C15 13 13 15 12 24C11 15 9 13 0 12C9 11 11 9 12 0Z" />
            </motion.svg>
          </div>

          {/* Crisp Focused Welcome Typography */}
          <motion.h1
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.12 }}
            className="text-[32px] sm:text-[36px] font-extrabold tracking-[-0.035em] leading-[1.06] text-[#FAF8F5]"
          >
            Fair Food Delivery <br />
            at Your Door
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.2 }}
            className="mt-3 text-sm text-white/65 max-w-[290px] leading-relaxed"
          >
            Exact dine-in menu prices with <span className="text-[#C6FF33] font-semibold">₹0 platform fees</span> for you, and flat 10–12% rates for local kitchens.
          </motion.p>
        </section>

        {/* Bottom Focused Get Started CTA */}
        <footer className="space-y-3 pt-2">
          <motion.button
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.26 }}
            whileHover={{ scale: 1.015 }}
            whileTap={{ scale: 0.97 }}
            type="button"
            onClick={enterMarketplace}
            className="w-full py-4 px-6 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-extrabold text-base tracking-tight flex items-center justify-center gap-2.5 shadow-coral-glow transition-colors"
          >
            <span>Get Started</span>
            <ArrowRight size={18} />
          </motion.button>

          <div className="text-center font-mono text-[11px] text-white/45">
            Live in {location}
          </div>
        </footer>
      </div>
    </main>
  );
}
