import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, CheckCircle2, Printer, Sparkles } from 'lucide-react';
import { playTactileClick } from '../utils/sound';
import { RoundSealSticker } from './DelishioCreatives';

export const ProblemSection: React.FC = () => {
  const [mode, setMode] = useState<'other' | 'delishio'>('delishio');
  const [printCount, setPrintCount] = useState(1);

  const switchMode = (next: 'other' | 'delishio') => {
    playTactileClick(next === 'delishio' ? 'success' : 'pop');
    setMode(next);
    setPrintCount((c) => c + 1);
  };

  const dispenseAgain = () => {
    playTactileClick('pop');
    setPrintCount((c) => c + 1);
  };

  return (
    <section id="why" className="relative w-full py-16 sm:py-24 lg:py-28 bg-delishio-bg text-delishio-ink overflow-hidden">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 sm:gap-12 lg:gap-16 items-start">
          {/* Left: Punchy Editorial Copy */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 lg:pt-8 space-y-5 sm:space-y-6 max-w-xl mx-auto sm:text-center lg:text-left lg:mx-0 lg:max-w-none"
          >
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-delishio-sand border border-black/[0.06] text-[11px] font-mono uppercase tracking-widest text-delishio-ember font-bold">
              <Sparkles size={12} />
              <span>The Bill Test</span>
            </div>

            <h2 className="text-[36px] min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.04em] text-delishio-ink leading-[0.98]">
              Food got <br />
              complicated. <br />
              <span className="text-delishio-ember">Print the truth.</span>
            </h2>

            <div className="space-y-3 pt-1 sm:pt-2 text-[15px] sm:text-lg text-delishio-muted font-medium">
              <p className="flex items-center gap-3 sm:justify-center lg:justify-start">
                <span className="w-2 h-2 rounded-full bg-delishio-ember flex-shrink-0" />
                <span>Zero random platform fees for diners.</span>
              </p>
              <p className="flex items-center gap-3 sm:justify-center lg:justify-start">
                <span className="w-2 h-2 rounded-full bg-delishio-ember flex-shrink-0" />
                <span>No inflated menus or surge tricks.</span>
              </p>
              <p className="flex items-center gap-3 sm:justify-center lg:justify-start">
                <span className="w-2 h-2 rounded-full bg-delishio-ember flex-shrink-0" />
                <span>Kitchens keep what they earn.</span>
              </p>
            </div>

            {/* Quick Verdict Callout */}
            <div className="p-5 rounded-3xl bg-[#230C33] text-white studio-shadow text-left border border-white/10">
              <div className="flex items-center justify-between gap-2 mb-2">
                <span className="text-[10px] font-mono uppercase tracking-widest text-delishio-lime font-bold">
                  Two-Sided Receipt Audit
                </span>
                <span className="px-2 py-0.5 rounded-full bg-delishio-ember text-white text-[10px] font-mono font-bold">
                  Live Switch
                </span>
              </div>
              <p className="text-sm font-semibold text-white/90 leading-relaxed">
                Toggle the <span className="text-delishio-lime font-bold">Bill Vending Machine</span> to compare what the diner pays vs. what the restaurant actually takes home.
              </p>
            </div>
          </motion.div>

          {/* Right: Tactile Bill Vending Machine */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 flex flex-col items-center w-full"
          >
            <div className="w-full max-w-md relative">
              {/* Branded Circular Sticker slapped on the hardware */}
              <div className="hidden sm:block absolute -top-6 -right-8 z-30 rotate-12 pointer-events-none">
                <RoundSealSticker
                  topText="Order us on"
                  bottomText="EXACT PRICE • ₹0 FEE"
                  tone="lime"
                  size="sm"
                />
              </div>
              {/* Machine Chassis (Teenage Engineering / Nothing Tactile Hardware Style) */}
              <div className="relative z-20 rounded-[28px] sm:rounded-[32px] bg-[#ECE8DF] border-2 border-[#DCD5C7] p-4 min-[400px]:p-5 sm:p-6 shadow-[0_24px_50px_rgba(20,19,17,0.12),inset_0_2px_0_rgba(255,255,255,0.8)]">
                {/* Hardware Top Screws & Model Plate */}
                <div className="flex items-center justify-between gap-2 mb-4">
                  <div className="flex items-center gap-2 min-w-0">
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CFC7B8] border border-black/15 shadow-inner flex-shrink-0" />
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-delishio-muted truncate">
                      DELISHIO • BILL-O-MATIC 01
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 flex-shrink-0">
                    <span
                      className={`w-2 h-2 rounded-full transition-colors ${
                        mode === 'delishio'
                          ? 'bg-delishio-lime shadow-[0_0_8px_#B9F527]'
                          : 'bg-[#FF4D3D] shadow-[0_0_8px_#FF4D3D]'
                      }`}
                    />
                    <span className="w-2.5 h-2.5 rounded-full bg-[#CFC7B8] border border-black/15 shadow-inner" />
                  </div>
                </div>

                {/* OLED Dot-Matrix Screen (Deep Plum Dark Surface) */}
                <div className="rounded-2xl bg-[#230C33] p-3.5 sm:p-4 border border-white/10 shadow-inner mb-4 sm:mb-5">
                  <div className="flex items-center justify-between gap-2 text-[10px] font-mono uppercase tracking-wider mb-1.5">
                    <span className="text-white/55">STATUS MONITOR</span>
                    <span className={mode === 'delishio' ? 'text-delishio-lime font-bold whitespace-nowrap' : 'text-[#FF4D3D] font-bold whitespace-nowrap'}>
                      {mode === 'delishio' ? '● ₹0 FEE MODE' : '▲ FEE ALERT'}
                    </span>
                  </div>
                  <div className="font-mono text-xs min-[400px]:text-sm sm:text-base font-bold tracking-tight text-white">
                    {mode === 'delishio'
                      ? 'DELISHIO // ₹0 PLATFORM FEE'
                      : 'OTHER APPS // +4 HIDDEN FEES'}
                  </div>
                </div>

                {/* Physical Mode Rocker & Print Button */}
                <div className="flex items-center justify-between gap-2.5 sm:gap-3">
                  {/* Chunky 2-Way Mode Selector */}
                  <div className="flex-1 bg-[#DED8CA] p-1.5 rounded-2xl border border-black/10 grid grid-cols-2 gap-1.5 shadow-inner">
                    <button
                      onClick={() => switchMode('other')}
                      className={`py-2.5 px-2 sm:px-3 rounded-xl text-xs font-extrabold tracking-tight transition-all ${
                        mode === 'other'
                          ? 'bg-[#230C33] text-white shadow-md scale-[0.98]'
                          : 'text-delishio-muted hover:text-delishio-ink'
                      }`}
                    >
                      Other Apps
                    </button>
                    <button
                      onClick={() => switchMode('delishio')}
                      className={`py-2.5 px-2 sm:px-3 rounded-xl text-xs font-extrabold tracking-tight transition-all ${mode === 'delishio'
                        ? 'bg-delishio-ember text-white shadow-md shadow-delishio-ember/30 scale-[0.98]'
                        : 'text-delishio-muted hover:text-delishio-ink'
                        }`}
                    >
                      Delishio
                    </button>
                  </div>

                  {/* Tactile Reprint Button */}
                  <button
                    onClick={dispenseAgain}
                    className="w-11 h-11 rounded-2xl bg-white hover:bg-delishio-bg border border-black/15 shadow-sm flex items-center justify-center text-delishio-ink active:scale-90 transition-transform flex-shrink-0"
                    title="Reprint receipt"
                    aria-label="Reprint receipt"
                  >
                    <Printer size={17} />
                  </button>
                </div>

                {/* Recessed Receipt Output Slot */}
                <div className="mt-4 sm:mt-5 pt-2">
                  <div className="h-3.5 rounded-full bg-[#1C1A17] border-b border-white/60 shadow-[inset_0_3px_6px_rgba(0,0,0,0.85)]" />
                </div>
              </div>

              {/* Dispensed Animated Paper Thermal Receipt (Slides out of the slot!) */}
              <div className="relative z-10 -mt-2 px-3 min-[400px]:px-5 sm:px-7 overflow-hidden pb-3">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={`${mode}-${printCount}`}
                    initial={{ y: -260, opacity: 0.4 }}
                    animate={{ y: 0, opacity: 1 }}
                    exit={{ y: -120, opacity: 0 }}
                    transition={{ type: 'spring', stiffness: 190, damping: 22 }}
                    className="relative bg-white text-delishio-ink pt-7 pb-6 px-4 sm:px-6 shadow-[0_18px_40px_rgba(20,19,17,0.14)] border-x border-black/[0.08]"
                  >
                    {/* Receipt Header */}
                    <div className="text-center pb-3 border-b border-dashed border-black/20">
                      <div className="font-mono text-[11px] font-bold uppercase tracking-widest text-delishio-ink">
                        {mode === 'delishio' ? '*** DELISHIO RECEIPT ***' : '*** TYPICAL APP BILL ***'}
                      </div>
                      <div className="font-mono text-[10px] text-delishio-muted mt-0.5">
                        RAJOURI GARDEN • ORDER #DL-402
                      </div>
                    </div>

                    {/* Base Food Items */}
                    <div className="py-3 space-y-1.5 font-mono text-xs border-b border-dashed border-black/20">
                      <div className="flex justify-between">
                        <span>1x HANDI DUM BIRYANI</span>
                        <span>₹450</span>
                      </div>
                      <div className="flex justify-between">
                        <span>1x BURANI RAITA</span>
                        <span>₹90</span>
                      </div>
                      <div className="flex justify-between text-delishio-muted">
                        <span>GOVT GST (5%)</span>
                        <span>₹27</span>
                      </div>
                    </div>

                    {/* Dynamic Fees Block */}
                    {mode === 'other' ? (
                      <div className="py-3 space-y-1.5 font-mono text-xs border-b border-dashed border-black/20">
                        <div className="flex justify-between text-red-600 font-semibold">
                          <span className="flex items-center gap-1">
                            <AlertCircle size={12} /> PLATFORM FEE
                          </span>
                          <span>+₹12</span>
                        </div>
                        <div className="flex justify-between text-red-600 font-semibold">
                          <span className="flex items-center gap-1">
                            <AlertCircle size={12} /> PEAK SURGE
                          </span>
                          <span>+₹25</span>
                        </div>
                        <div className="flex justify-between text-red-600 font-semibold">
                          <span className="flex items-center gap-1">
                            <AlertCircle size={12} /> PACKAGING MARKUP
                          </span>
                          <span>+₹35</span>
                        </div>
                        <div className="flex justify-between text-delishio-ink">
                          <span>DELIVERY FEE</span>
                          <span>+₹45</span>
                        </div>
                        <div className="mt-2 p-2.5 rounded-xl bg-red-50 border border-red-200/70 text-[10px] text-red-700 font-semibold space-y-0.5">
                          <div>+ 30–40% AGGREGATOR COMMISSION</div>
                          <div className="text-red-900 font-extrabold">KITCHEN TAKES ONLY ~₹350 HOME</div>
                        </div>
                      </div>
                    ) : (
                      <div className="py-3 space-y-1.5 font-mono text-xs border-b border-dashed border-black/20">
                        <div className="flex justify-between items-center text-delishio-ink font-bold">
                          <span className="flex items-center gap-1">
                            <CheckCircle2 size={12} className="text-delishio-basil" /> PLATFORM FEE
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-delishio-lime text-delishio-limeInk font-extrabold">
                            ₹0.00
                          </span>
                        </div>
                        <div className="flex justify-between text-delishio-ink font-semibold">
                          <span>EXACT MENU PRICE</span>
                          <span className="px-1.5 py-0.5 rounded bg-delishio-lime/60 text-delishio-limeInk font-bold">
                            YES
                          </span>
                        </div>
                        <div className="flex justify-between text-delishio-ink">
                          <span>DIRECT DELIVERY</span>
                          <span>+₹35</span>
                        </div>
                        <div className="mt-2 p-2.5 rounded-xl bg-[#230C33] text-[10px] text-delishio-lime font-semibold space-y-0.5">
                          <div>✓ 10–12% FLAT PARTNER RATE</div>
                          <div className="text-white font-extrabold">KITCHEN KEEPS ~90% (₹486) HOME</div>
                        </div>
                      </div>
                    )}

                    {/* Total Footer */}
                    <div className="pt-3 flex items-baseline justify-between font-mono">
                      <div>
                        <div className="text-[10px] text-delishio-muted uppercase">TOTAL</div>
                        {mode === 'delishio' ? (
                          <div className="inline-block mt-0.5 px-2 py-0.5 rounded-full bg-delishio-lime text-delishio-limeInk text-[11px] font-extrabold">
                            ₹82 SAVED!
                          </div>
                        ) : (
                          <div className="text-[11px] font-bold text-red-600">₹82 EXTRA</div>
                        )}
                      </div>
                      <div
                        className={`text-2xl font-black ${mode === 'delishio' ? 'text-delishio-ember' : 'text-delishio-ink'
                          }`}
                      >
                        {mode === 'delishio' ? '₹602' : '₹684'}
                      </div>
                    </div>

                    {/* Minimal Barcode Decor */}
                    <div className="mt-4 pt-3 border-t border-black/10 flex flex-col items-center gap-1 opacity-40">
                      <div className="w-40 h-4 bg-[repeating-linear-gradient(90deg,#141311,#141311_2px,transparent_2px,transparent_4px,#141311_4px,#141311_5px,transparent_5px,transparent_8px)]" />
                    </div>

                    {/* Serrated Zigzag Bottom Edge */}
                    <div
                      className="absolute left-0 right-0 -bottom-2.5 h-3 bg-white"
                      style={{
                        clipPath:
                          'polygon(0 0, 4% 100%, 8% 0, 12% 100%, 16% 0, 20% 100%, 24% 0, 28% 100%, 32% 0, 36% 100%, 40% 0, 44% 100%, 48% 0, 52% 100%, 56% 0, 60% 100%, 64% 0, 68% 100%, 72% 0, 76% 100%, 80% 0, 84% 100%, 88% 0, 92% 100%, 96% 0, 100% 100%, 100% 0)',
                      }}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
