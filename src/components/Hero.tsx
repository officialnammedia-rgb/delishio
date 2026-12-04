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
  const videoRef = useRef<HTMLVideoElement>(null);
  const sectionRef = useRef<HTMLElement>(null);
  const shouldReduceMotion = useReducedMotion();

  const [isDesktop, setIsDesktop] = useState(() =>
    typeof window !== 'undefined' ? window.matchMedia('(min-width: 768px)').matches : true
  );
  const [canHover, setCanHover] = useState(false);
  const [isPlaying, setIsPlaying] = useState(true);
  const [wordIdx, setWordIdx] = useState(0);
  const [videoLoaded, setVideoLoaded] = useState(false);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 50 });

  useEffect(() => {
    const mqDesktop = window.matchMedia('(min-width: 768px)');
    const mqHover = window.matchMedia('(hover: hover) and (pointer: fine)');
    const updateMedia = () => {
      setIsDesktop(mqDesktop.matches);
      setCanHover(mqHover.matches);
    };
    updateMedia();
    mqDesktop.addEventListener('change', updateMedia);
    mqHover.addEventListener('change', updateMedia);
    return () => {
      mqDesktop.removeEventListener('change', updateMedia);
      mqHover.removeEventListener('change', updateMedia);
    };
  }, []);

  useEffect(() => {
    const wordTimer = setInterval(() => {
      setWordIdx((prev) => (prev + 1) % KINETIC_WORDS.length);
    }, 2500);
    return () => clearInterval(wordTimer);
  }, []);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    if (shouldReduceMotion || !canHover || !sectionRef.current) return;
    const rect = sectionRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setSpotlight({ x, y });
  };

  const togglePlay = () => {
    const video = videoRef.current;
    if (!video) return;
    if (video.paused) {
      video.play().catch(() => {});
      setIsPlaying(true);
    } else {
      video.pause();
      setIsPlaying(false);
    }
    playTactileClick('tap');
  };

  const scrollToNext = () => {
    playTactileClick('tab');
    const el = document.getElementById('partner-rates') || document.getElementById('why');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  const videoSrc = isDesktop ? '/videos/hero-food.mp4' : '/videos/hero-food-mobile.mp4';

  return (
    <section
      ref={sectionRef}
      onMouseMove={canHover ? handleMouseMove : undefined}
      className="relative w-full min-h-screen min-h-[100dvh] flex flex-col justify-between items-center overflow-hidden bg-delishio-dark pt-20 sm:pt-24 pb-6 sm:pb-8 px-4 sm:px-6"
    >
      {/* Full-Bleed Live-Action Energetic Food Video (Single Source Rendered Per Device) */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
        <div
          className={`absolute inset-0 bg-cover bg-center transition-opacity duration-500 ${
            videoLoaded ? 'opacity-0' : 'opacity-100'
          }`}
          style={{ backgroundImage: `url('/images/hero-poster.webp')` }}
        />

        <video
          key={videoSrc}
          ref={videoRef}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          onLoadedData={() => setVideoLoaded(true)}
          className="w-full h-full object-cover object-center scale-[1.02]"
          poster="/images/hero-poster.webp"
        >
          <source src={videoSrc} type="video/mp4" />
        </video>

        {/* Film grain kept desktop-only so mobile video compositing stays 60fps */}
        <div className="hidden md:block absolute inset-0 film-grain opacity-30" />

        {/* Interactive Subtle Electric Coral Spotlight (Hover devices only) */}
        {canHover && (
          <div
            className="absolute inset-0 transition-opacity duration-300"
            style={{
              background: `radial-gradient(560px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255, 77, 61, 0.22), transparent 65%)`,
            }}
          />
        )}

        {/* Balanced Deep Plum Tint (#230C33) — Crisp contrast without expensive per-frame filters */}
        <div className="absolute inset-0 bg-[#230C33]/42" />
        <div
          className="absolute inset-0"
          style={{
            background:
              'radial-gradient(ellipse 68% 58% at 50% 50%, rgba(35,12,51,0.58) 0%, rgba(35,12,51,0.32) 60%, rgba(22,6,34,0.68) 100%)',
          }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#230C33]/85 via-transparent to-[#230C33]/45" />
      </div>

      {/* Top Spacer */}
      <div className="h-2 sm:h-4" />

      {/* Centered Focal Composition */}
      <div className="relative z-10 max-w-4xl mx-auto w-full flex flex-col items-center text-center my-auto px-1">
        {/* Minimal Pilot Tag with Strict Electric Lime Badges */}
        <motion.div
          initial={shouldReduceMotion ? false : { opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="inline-flex flex-wrap items-center justify-center gap-2 px-3 py-1.5 rounded-full bg-[#160622]/80 md:backdrop-blur-md border border-white/15 mb-4 sm:mb-5 text-[10px] sm:text-[11px] font-mono tracking-wider uppercase text-white shadow-lg"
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
          initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          className="mb-3 sm:mb-4 flex items-center justify-center select-none"
        >
          <DelishioLogo variant="light" className="h-10 min-[400px]:h-12 sm:h-14 md:h-15 lg:h-16 w-auto" />
        </motion.div>

        {/* Concentrated Kinetic Centered Display Headline — Full Descender Clearance */}
        <h1 className="text-[40px] min-[390px]:text-[44px] min-[430px]:text-5xl sm:text-6xl md:text-7xl lg:text-[84px] xl:text-[94px] [@media(max-height:760px)]:lg:text-[76px] font-black tracking-[-0.04em] leading-[1.03] text-white select-none w-full">
          <span className="block overflow-hidden pb-[0.06em]">
            <motion.span
              initial={shouldReduceMotion ? false : { y: '100%', opacity: 0 }}
              animate={{ y: '0%', opacity: 1 }}
              transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
              className="block will-change-transform"
              style={{ textShadow: '0 10px 30px rgba(22, 6, 34, 0.85)' }}
            >
              Food, without
            </motion.span>
          </span>

          <span className="relative inline-block pb-4 sm:pb-5 mt-0.5">
            <div className="relative min-h-[1.24em] pb-[0.18em] overflow-hidden flex items-center justify-center px-3 sm:px-4">
              <AnimatePresence mode="wait">
                <motion.span
                  key={wordIdx}
                  initial={shouldReduceMotion ? false : { y: '85%', opacity: 0, rotateX: -28, transformPerspective: 800 }}
                  animate={{ y: '0%', opacity: 1, rotateX: 0, transformPerspective: 800 }}
                  exit={shouldReduceMotion ? undefined : { y: '-85%', opacity: 0, rotateX: 28, transformPerspective: 800 }}
                  transition={{ duration: 0.42, ease: [0.22, 1, 0.36, 1] }}
                  className="block kinetic-ember-text leading-[1.08] whitespace-nowrap will-change-transform drop-shadow-[0_10px_28px_rgba(255,77,61,0.52)]"
                >
                  {KINETIC_WORDS[wordIdx]}
                </motion.span>
              </AnimatePresence>
            </div>

            {/* Centered Animated Electric Coral Brush Stroke Underline — Safely Below "g" Descender */}
            <svg
              className="absolute left-1/2 -translate-x-1/2 bottom-0.5 sm:bottom-1 w-[86%] h-3 sm:h-3.5 pointer-events-none"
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
                transition={{ duration: 0.75, delay: 0.35, ease: [0.22, 1, 0.36, 1] }}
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
