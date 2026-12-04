import React, { useRef, useState, useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'framer-motion';
import { ArrowRight, ArrowUpRight, Play, Pause, ChevronsDown } from 'lucide-react';
import { playTactileClick } from '../utils/sound';
import { DelishioLogo } from './DelishioLogo';

interface HeroProps {
  onOpenOrderModal: () => void;
  onOpenPartnerModal: () => void;
}

const KINETIC_WORDS = ['the extra.', 'the 35% cut.', 'the fees.', 'the surge.'];

export const Hero: React.FC<HeroProps> = ({ onOpenOrderModal, onOpenPartnerModal }) => {
  const desktopVideoRef = useRef<HTMLVideoElement>(null);
  const mobileVideoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isPlaying, setIsPlaying] = useState(true);
  const [wordIdx, setWordIdx] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % KINETIC_WORDS.length);
    }, 2500);
    return () => clearInterval(wordTimer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !sectionRef.current) return;
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover)').matches) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  const togglePlay = () => {
    const activeVideo =
      desktopVideoRef.current && window.innerWidth >= 768
        ? desktopVideoRef.current
        : mobileVideoRef.current || desktopVideoRef.current;

    if (activeVideo) {
      if (activeVideo.paused) {
        desktopVideoRef.current?.play().catch(() => {});
        mobileVideoRef.current?.play().catch(() => {});
        setIsPlaying(true);
      } else {
        desktopVideoRef.current?.pause();
        mobileVideoRef.current?.pause();
        setIsPlaying(false);
      }
      playTactileClick('tap');
    }
  };

  const scrollToNext = () => {
    playTactileClick('tab');
    const el = document.getElementById('why');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative w-full min-h-screen min-h-[100dvh] flex flex-col justify-between items-center overflow-hidden bg-delishio-dark pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-6"
    >
      {/* Full-Bleed Live-Action Energetic Food Video */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-700 ${videoLoaded ? 'opacity-0' : 'opacity-100'
            }`}
          style={{ backgroundImage: `url('/images/hero-poster.webp')` }}
        />

        <video
          ref={desktopVideoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoLoaded(true)}
          className="hidden md:block w-full h-full object-cover object-center scale-[1.03] filter brightness-[0.86] contrast-[1.08] saturate-[1.16]"
          poster="/images/hero-poster.webp"
        >
          <source src="/videos/hero-food.mp4" type="video/mp4" />
        </video>

        <video
          ref={mobileVideoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoLoaded(true)}
          className="md:hidden w-full h-full object-cover object-center scale-[1.03] filter brightness-[0.82] contrast-[1.08] saturate-[1.15]"
          poster="/images/hero-poster.webp"
        >
          <source src="/videos/hero-food-mobile.mp4" type="video/mp4" />
        </video>

        <div className="absolute inset-0 film-grain opacity-35" />

        {/* Interactive Subtle Electric Coral Spotlight */}
        <div
          className="absolute inset-0 transition-opacity duration-300"
          style={{
            background: `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 77, 61, 0.22), transparent 65%)`,
          }}
        />

        {/* Light Deep Plum Tint (#230C33) — Video stays vivid & visible while text pops */}
        <div className="absolute inset-0 bg-[#230C33]/35" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 65% 55% at 50% 50%, rgba(35,12,51,0.58) 0%, rgba(35,12,51,0.26) 60%, rgba(22,6,34,0.62) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#230C33]/85 via-transparent to-[#230C33]/40" />
      </div>

      {/* Top Spacer */}
      <div className="h-2 sm:h-4" />

      {/* Centered Focal Composition */}
      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center my-auto px-1">
        {/* Minimal Pilot Tag with Strict Electric Lime Badges */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-[#160622]/75 backdrop-blur-md border border-white/15 mb-4 sm:mb-5 text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-white shadow-lg"
        >
          <span className="w-2 h-2 rounded-full bg-[#FF4D3D] animate-ping" />
          <span>West Delhi Pilot</span>
          <span className="px-2 py-0.5 rounded-full bg-delishio-lime text-delishio-limeInk font-extrabold text-[10px]">
            10–12% Partner Rate
          </span>
          <span className="hidden min-[420px]:inline-block px-2 py-0.5 rounded-full bg-white/15 text-white font-bold text-[10px]">
            ₹0 Diner Fee
          </span>
        </motion.div>

        {/* Centered Brand Wordmark */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 sm:mb-4 flex items-center justify-center select-none"
        >
          <DelishioLogo variant="light" className="h-10 min-[400px]:h-12 sm:h-14 md:h-15 lg:h-16 w-auto drop-shadow-[0_10px_28px_rgba(22,6,34,0.75)]" />
        </motion.div>

        {/* Concentrated Kinetic Centered Display Headline — Popping Out */}
        <h1 className="text-[42px] min-[400px]:text-5xl sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[94px] [@media(max-height:760px)]:lg:text-[76px] font-black tracking-[-0.045em] leading-[0.94] text-white select-none drop-shadow-[0_12px_38px_rgba(22,6,34,0.9)]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={shouldReduceMotion ? false : { y: '105%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
              className="block"
            >
              Food, without
            </motion.span>
          </span>

          <span className="relative inline-block pb-3 mt-1">
            <div className="relative h-[1.06em] overflow-hidden px-1 sm:px-2">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIdx}
                  initial={shouldReduceMotion ? false : { y: '95%', opacity: 0, rotateX: -25 }}
                  animate={{ y: '0%', opacity: 1, rotateX: 0 }}
                  exit={shouldReduceMotion ? undefined : { y: '-95%', opacity: 0, rotateX: 25 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="block kinetic-ember-text drop-shadow-[0_12px_35px_rgba(255,77,61,0.5)] whitespace-nowrap"
                >
                  {KINETIC_WORDS[wordIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Centered Animated Electric Coral Brush Stroke Underline */}
            <svg
              className="absolute left-1/2 -translate-x-1/2 -bottom-0.5 w-[92%] h-3 sm:h-3.5 pointer-events-none"
              viewBox="0 0 420 14"
              fill="none"
              preserveAspectRatio="none"
            >
              <motion.path
                d="M6 10C115 3.5 305 2.5 414 9"
                stroke="#FF4D3D"
                strokeWidth="4.5"
                strokeLinecap="round"
                initial={shouldReduceMotion ? false : { pathLength: 0, opacity: 0 }}
                animate={{ pathLength: 1, opacity: 1 }}
                transition={{ duration: 0.85, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
              />
            </svg>
          </span>
        </h1>

        {/* Crisp 1-Liner */}
        <motion.p
          initial={shouldReduceMotion ? false : { opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.25 }}
          className="mt-4 sm:mt-6 text-[15px] sm:text-lg md:text-xl text-white/90 font-medium leading-relaxed max-w-md sm:max-w-xl tracking-tight drop-shadow-[0_4px_16px_rgba(22,6,34,0.85)]"
        >
          Restaurants keep up to <strong className="text-delishio-lime font-extrabold">90%</strong> with flat 10–12% rates. <br className="hidden sm:inline" />
          Diners pay exact menu prices with ₹0 platform fees.
        </motion.p>

        {/* Centered Tactile Dual Pill CTAs */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, delay: 0.35 }}
          className="mt-7 sm:mt-8 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-3.5 w-full max-w-xs sm:max-w-none"
        >
          <button
            onClick={() => {
              playTactileClick('pop');
              onOpenPartnerModal();
            }}
            className="group w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-3.5 pl-6 pr-2.5 py-2.5 rounded-full bg-delishio-ember hover:bg-white text-white hover:text-[#230C33] font-extrabold text-sm tracking-tight transition-all duration-300 shadow-[0_14px_38px_rgba(255,77,61,0.45)] active:scale-95"
          >
            <span>Pre-Register Kitchen</span>
            <span className="w-9 h-9 rounded-full bg-[#230C33] text-white flex items-center justify-center transition-transform duration-300 group-hover:scale-105 group-hover:rotate-12">
              <ArrowUpRight size={16} />
            </span>
          </button>

          <button
            onClick={() => {
              playTactileClick('tab');
              onOpenOrderModal();
            }}
            className="w-full sm:w-auto px-7 py-3.5 rounded-full bg-[#160622]/70 hover:bg-white/15 text-white font-semibold text-sm tracking-tight border border-white/25 backdrop-blur-md transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
          >
            <span>Join Diner Waitlist</span>
            <ArrowRight size={15} className="text-white/80" />
          </button>
        </motion.div>
      </div>

      {/* Centered Scroll Down Anchor + Discrete Video Control */}
      <div className="relative z-10 w-full max-w-6xl mx-auto flex items-center justify-center pt-6">
        <button
          onClick={scrollToNext}
          className="group inline-flex items-center gap-2 text-xs font-medium tracking-wide text-white/80 hover:text-white transition-colors"
        >
          <span>Scroll down</span>
          <ChevronsDown size={15} className="text-delishio-ember animate-bounce" />
        </button>

        <button
          onClick={togglePlay}
          className="absolute right-0 p-2 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-colors border border-white/15 backdrop-blur-md"
          aria-label={isPlaying ? 'Pause hero video' : 'Play hero video'}
          title={isPlaying ? 'Pause video' : 'Play video'}
        >
          {isPlaying ? <Pause size={12} /> : <Play size={12} />}
        </button>
      </div>
    </section>
  );
};
