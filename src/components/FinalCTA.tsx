import React from 'react';
import { ArrowRight, ArrowUpRight } from 'lucide-react';
import { playTactileClick } from '../utils/sound';
import { RoundSealSticker } from './DelishioCreatives';

interface FinalCTAProps {
  onOpenOrderModal: () => void;
  onOpenPartnerModal: () => void;
}

export const FinalCTA: React.FC<FinalCTAProps> = ({ onOpenOrderModal, onOpenPartnerModal }) => {
  return (
    <section className="w-full py-8 sm:py-14 lg:py-16 bg-delishio-bg px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto rounded-[28px] sm:rounded-[40px] lg:rounded-[48px] bg-[#230C33] text-white py-14 sm:py-20 lg:py-28 px-5 sm:px-10 lg:px-12 relative overflow-hidden studio-shadow border border-white/10">
        {/* Electric Coral Glow — Zero-blur radial gradient for smooth mobile GPU */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background: 'radial-gradient(circle 340px at 50% 48%, rgba(255, 77, 61, 0.24), transparent 72%)',
          }}
        />

        {/* Tactile Rotating Lime Stamp (Desktop Corner Creative) */}
        <div className="hidden lg:block absolute top-8 right-10 z-10 rotate-6 opacity-95 pointer-events-none">
          <RoundSealSticker
            topText="Keep 90% Home"
            bottomText="10–12% FLAT • NOT 30–40%"
            centerLabel="90%"
            showWordmark={false}
            tone="lime"
            size="md"
            rotate
          />
        </div>

        <div className="relative z-10 text-center flex flex-col items-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 mb-4 sm:mb-5">
            <span className="px-3 py-1 rounded-full bg-delishio-lime text-delishio-limeInk text-[11px] font-mono uppercase tracking-wider font-extrabold">
              10–12% Partner Rate
            </span>
            <span className="text-[11px] font-mono uppercase tracking-widest text-delishio-ember font-bold">
              • Founding Pre-Registration Open
            </span>
          </div>

          <h2 className="text-[34px] min-[400px]:text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-black tracking-[-0.04em] uppercase leading-[0.94]">
            Keep 90% in your kitchen. <br />
            <span className="kinetic-ember-text">Grow every year.</span>
          </h2>

          <p className="mt-5 sm:mt-6 text-[15px] sm:text-lg lg:text-xl text-white/80 font-normal max-w-xl leading-relaxed">
            Accepting restaurants, cloud kitchens & cafes in West Delhi first — lock 10–12% flat rates (never 30–40%) plus your free counter creative kit.
          </p>

          <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row items-center gap-3 sm:gap-3.5 w-full max-w-xs sm:max-w-none justify-center">
            <button
              onClick={() => {
                playTactileClick('pop');
                onOpenPartnerModal();
              }}
              className="group w-full sm:w-auto inline-flex items-center justify-between sm:justify-center gap-4 pl-7 pr-2.5 py-2.5 rounded-full bg-delishio-ember hover:bg-white text-white hover:text-[#230C33] font-extrabold text-sm tracking-tight transition-all duration-300 shadow-[0_14px_38px_rgba(255,77,61,0.4)] active:scale-95"
            >
              <span>Lock 10–12% Kitchen Rate</span>
              <span className="w-9 h-9 rounded-full bg-[#230C33] text-white flex items-center justify-center group-hover:rotate-12 transition-transform">
                <ArrowUpRight size={16} />
              </span>
            </button>

            <button
              onClick={() => {
                playTactileClick('tab');
                onOpenOrderModal();
              }}
              className="w-full sm:w-auto px-8 py-4 rounded-full bg-white/10 hover:bg-white/20 text-white font-semibold text-sm tracking-tight border border-white/20 transition-all duration-300 flex items-center justify-center gap-2 active:scale-95"
            >
              <span>Join Diner Waitlist</span>
              <ArrowRight size={15} className="text-white/70" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
};
