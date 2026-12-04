import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Utensils, QrCode, ShieldCheck, ArrowUpRight, Sparkles, CheckCircle2, Smartphone, Flame, Zap } from 'lucide-react';
import { playTactileClick } from '../utils/sound';
import { DelishioLogo } from './DelishioLogo';
import { AcrylicStandProp } from './DelishioCreatives';

interface EcosystemSectionProps {
  onOpenPartnerModal: () => void;
  onOpenOrderModal: () => void;
}

export const EcosystemSection: React.FC<EcosystemSectionProps> = ({
  onOpenPartnerModal,
  onOpenOrderModal,
}) => {
  const [audience, setAudience] = useState<'kitchens' | 'diners'>('kitchens');
  const [qrScanned, setQrScanned] = useState(false);

  return (
    <section id="ecosystem" className="relative w-full py-16 sm:py-24 lg:py-28 bg-white text-delishio-ink border-y border-black/[0.06]">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Header + Tactile Switch */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 sm:gap-8 mb-10 sm:mb-14">
          <div className="max-w-xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-delishio-bg border border-black/[0.06] text-[11px] font-mono uppercase tracking-widest text-delishio-ember font-bold mb-4">
              <Zap size={12} className="fill-delishio-ember" />
              <span>One Balanced Loop</span>
            </div>
            <h2 className="text-[36px] min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.04em] leading-[0.98]">
              Better for kitchens. <br />
              <span className="text-delishio-ember">Better for you.</span>
            </h2>
          </div>

          {/* Chunky Pill Switcher */}
          <div className="w-full sm:w-auto grid grid-cols-2 sm:inline-flex flex-shrink-0 rounded-full bg-delishio-sand p-1.5 border border-black/[0.06] self-start lg:self-auto shadow-inner">
            <button
              onClick={() => {
                playTactileClick('tab');
                setAudience('kitchens');
              }}
              className={`px-3.5 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap text-center ${audience === 'kitchens'
                ? 'bg-delishio-ember text-white shadow-md shadow-delishio-ember/25'
                : 'text-delishio-muted hover:text-delishio-ink'
                }`}
            >
              For Kitchens & Cafes
            </button>
            <button
              onClick={() => {
                playTactileClick('tab');
                setAudience('diners');
              }}
              className={`px-3.5 sm:px-5 py-2.5 rounded-full text-xs sm:text-sm font-bold transition-all whitespace-nowrap text-center ${audience === 'diners'
                ? 'bg-delishio-ember text-white shadow-md shadow-delishio-ember/25'
                : 'text-delishio-muted hover:text-delishio-ink'
                }`}
            >
              For Diners
            </button>
          </div>
        </div>

        {/* Dynamic Tab View */}
        <AnimatePresence mode="wait">
          {audience === 'kitchens' ? (
            <motion.div
              key="kitchens"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch"
            >
              {/* Value Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-6 rounded-3xl bg-delishio-bg border border-black/[0.06] hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-2xl bg-delishio-ember text-white shadow-md shadow-delishio-ember/25 flex items-center justify-center mb-4 -rotate-3">
                    <Utensils size={18} />
                  </div>
                  <h3 className="text-lg font-extrabold text-delishio-ink">Keep ~90% Every Order</h3>
                  <p className="text-sm text-delishio-muted mt-1.5 leading-relaxed">
                    Flat 10–12% rate instead of the 30–40% aggregator apps take. Compound your yearly profit without cutting portions.
                  </p>
                </div>

                <div className="p-6 rounded-3xl bg-delishio-bg border border-black/[0.06] hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-2xl bg-[#230C33] text-white shadow-md shadow-[#230C33]/20 flex items-center justify-center mb-4 rotate-3">
                    <QrCode size={18} />
                  </div>
                  <h3 className="text-lg font-extrabold text-delishio-ink">Tables → Repeat Orders</h3>
                  <p className="text-sm text-delishio-muted mt-1.5 leading-relaxed">
                    Convert walk-in guests with complimentary Electric Coral Table QR tents — they reorder directly at 10–12% commission.
                  </p>
                </div>

                <div className="sm:col-span-2 p-6 rounded-3xl bg-delishio-sand/80 border border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="inline-flex items-center gap-2 mb-1.5">
                      <span className="px-2.5 py-0.5 rounded-full bg-delishio-lime text-delishio-limeInk text-[11px] font-mono uppercase font-extrabold">
                        10–12% Partner Rate
                      </span>
                      <span className="text-xs font-mono uppercase tracking-wider text-delishio-ink font-bold">
                        ₹0 Onboarding
                      </span>
                    </div>
                    <p className="text-sm font-semibold text-delishio-ink">
                      Pre-register now for West Delhi. Receive free counter stickers, Table QR stand & menu onboarding.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      playTactileClick('pop');
                      onOpenPartnerModal();
                    }}
                    className="group self-start sm:self-auto inline-flex items-center justify-center gap-3 pl-5 pr-2 py-2 rounded-full bg-delishio-ink text-white text-xs font-bold whitespace-nowrap transition-all active:scale-95"
                  >
                    <span>Pre-Register</span>
                    <span className="w-7 h-7 rounded-full bg-delishio-ember text-white flex items-center justify-center group-hover:rotate-12 transition-transform">
                      <ArrowUpRight size={13} />
                    </span>
                  </button>
                </div>
              </div>

              {/* Interactive TableOS QR Stand Creative (Deep Plum Mat + Coral Acrylic Stand Framework) */}
              <div className="lg:col-span-5 rounded-3xl bg-[#230C33] text-white p-5 sm:p-7 flex flex-col justify-between relative overflow-hidden studio-shadow border border-white/10">
                <div className="flex items-center justify-between gap-2 mb-4">
                  <DelishioLogo variant="light" className="h-5 w-auto" />
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-delishio-lime text-delishio-limeInk font-extrabold whitespace-nowrap">
                    Free Partner Stand
                  </span>
                </div>

                {/* Embedded Coral Acrylic Stand Creative */}
                <AcrylicStandProp kicker="Delishio TableOS • Tap QR to Test">
                  <div className="mt-2.5 flex items-center gap-4">
                    <motion.button
                      whileHover={{ scale: 1.05, rotate: -2 }}
                      whileTap={{ scale: 0.95 }}
                      onClick={() => {
                        playTactileClick('pop');
                        setQrScanned(!qrScanned);
                      }}
                      className="p-2.5 sm:p-3 rounded-2xl bg-white text-[#230C33] flex-shrink-0 shadow-lg relative"
                      title="Tap to simulate table QR scan"
                    >
                      <QrCode className="w-12 h-12 sm:w-14 sm:h-14" strokeWidth={1.8} />
                      {qrScanned && (
                        <span className="absolute -top-2 -right-2 w-6 h-6 rounded-full bg-delishio-lime text-[#230C33] flex items-center justify-center shadow">
                          <CheckCircle2 size={14} />
                        </span>
                      )}
                    </motion.button>
                    <div className="min-w-0">
                      <div className="text-sm sm:text-base font-black text-[#230C33] leading-tight">
                        {qrScanned ? 'Direct Menu Opened!' : 'Tap QR Storefront'}
                      </div>
                      <p className="text-xs text-[#230C33]/85 font-semibold leading-snug mt-1">
                        {qrScanned
                          ? 'Guest orders directly. Your kitchen keeps ~90% of the bill.'
                          : 'Opens in <600ms with zero app install — turns diners into repeat buyers.'}
                      </p>
                    </div>
                  </div>
                </AcrylicStandProp>

                <div className="mt-4 pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-white/65">
                  <span>Scan → Order → 90% Payout</span>
                  <span className="text-delishio-lime font-bold">Direct Margin Loop</span>
                </div>
              </div>
            </motion.div>
          ) : (
            <motion.div
              key="diners"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.25 }}
              className="grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-8 items-stretch"
            >
              {/* Value Cards */}
              <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="p-5 sm:p-6 rounded-3xl bg-delishio-bg border border-black/[0.06] hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-2xl bg-delishio-lime text-delishio-limeInk shadow-md flex items-center justify-center mb-4 -rotate-3">
                    <ShieldCheck size={18} />
                  </div>
                  <h3 className="text-lg font-extrabold text-delishio-ink">₹0 Platform Fee</h3>
                  <p className="text-sm text-delishio-muted mt-1.5 leading-relaxed">
                    Stop paying extra convenience fees every time you’re hungry. Clean, transparent checkout always.
                  </p>
                </div>

                <div className="p-5 sm:p-6 rounded-3xl bg-delishio-bg border border-black/[0.06] hover:-translate-y-0.5 transition-transform">
                  <div className="w-11 h-11 rounded-2xl bg-delishio-ember text-white shadow-md shadow-delishio-ember/25 flex items-center justify-center mb-4 rotate-3">
                    <Sparkles size={18} />
                  </div>
                  <h3 className="text-lg font-extrabold text-delishio-ink">Exact Menu Price</h3>
                  <p className="text-sm text-delishio-muted mt-1.5 leading-relaxed">
                    Curated local kitchens, authentic menus, and exact restaurant pricing — zero popups or markups.
                  </p>
                </div>

                <div className="sm:col-span-2 p-5 sm:p-6 rounded-3xl bg-delishio-sand/80 border border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div>
                    <div className="text-xs font-mono uppercase tracking-wider text-delishio-ember font-bold mb-1">
                      Early Access Pass • West Delhi
                    </div>
                    <p className="text-sm font-semibold text-delishio-ink">
                      Join the diner waitlist to get first invite access when kitchens go live near you.
                    </p>
                  </div>
                  <button
                    onClick={() => {
                      playTactileClick('pop');
                      onOpenOrderModal();
                    }}
                    className="group self-start sm:self-auto inline-flex items-center justify-center gap-3 pl-5 pr-2 py-2 rounded-full bg-delishio-ink text-white text-xs font-bold whitespace-nowrap transition-all active:scale-95"
                  >
                    <span>Join Waitlist</span>
                    <span className="w-7 h-7 rounded-full bg-delishio-ember text-white flex items-center justify-center group-hover:rotate-12 transition-transform">
                      <ArrowUpRight size={13} />
                    </span>
                  </button>
                </div>
              </div>

              {/* Diner App Preview (Deep Plum Surface + Coral Sleeve + Electric Lime Badges) */}
              <div className="lg:col-span-5 rounded-3xl bg-[#230C33] text-white p-5 sm:p-7 flex flex-col justify-between studio-shadow border border-white/10">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-2 text-xs font-mono text-white/80 min-w-0">
                    <Smartphone size={14} className="text-[#FF4D3D] flex-shrink-0" />
                    <span className="truncate">Rajouri Garden • West Delhi</span>
                  </div>
                  <span className="px-2.5 py-0.5 rounded-full text-[10px] font-mono bg-delishio-lime text-delishio-limeInk font-extrabold whitespace-nowrap">
                    ₹0 Platform Fee
                  </span>
                </div>

                {/* Coral Packaged Order Card */}
                <div className="my-4 rounded-2xl bg-[#FF4D3D] p-1 shadow-lg">
                  <div className="p-3.5 sm:p-4 rounded-xl bg-[#230C33] flex items-center gap-3.5 sm:gap-4">
                    <picture>
                      <source srcSet="/images/biryani-thumb.webp" type="image/webp" />
                      <img
                        src="/images/biryani-thumb.jpg"
                        alt="Handi Biryani"
                        width={64}
                        height={64}
                        loading="lazy"
                        decoding="async"
                        className="w-14 h-14 sm:w-16 sm:h-16 rounded-xl object-cover flex-shrink-0 border border-white/15"
                      />
                    </picture>
                    <div className="flex-1 min-w-0">
                      <div className="text-sm font-bold truncate">Awadhi Gosht Dum Biryani</div>
                      <div className="text-xs text-white/60 truncate">Copper & Clay • 25 mins</div>
                      <div className="mt-1.5 flex flex-wrap items-center gap-1.5 sm:gap-2 text-xs font-mono">
                        <span className="text-white font-bold">₹450</span>
                        <span className="px-2 py-0.5 rounded-full bg-delishio-lime text-delishio-limeInk font-extrabold text-[10px] whitespace-nowrap">
                          Exact Menu Price
                        </span>
                      </div>
                    </div>
                  </div>
                  <div className="px-3.5 py-1.5 flex items-center justify-between text-[10px] font-mono font-extrabold text-[#230C33] uppercase tracking-wider">
                    <span>Order us on delishio</span>
                    <span>Kitchen Keeps ~90%</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-xs font-mono text-white/65">
                  <span className="flex items-center gap-1.5">
                    <Flame size={13} className="text-[#FF4D3D]" /> Fast 4-Tap Checkout
                  </span>
                  <span className="text-delishio-lime flex items-center gap-1 font-bold">
                    <CheckCircle2 size={12} /> Honest Bill
                  </span>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Minimal 4-Step Flow Strip */}
        <div className="mt-10 sm:mt-14 pt-8 sm:pt-10 border-t border-black/[0.06] grid grid-cols-2 md:grid-cols-4 gap-4 sm:gap-6">
          {[
            { num: '01', title: 'Discover', desc: 'Honest local spots' },
            { num: '02', title: 'Order', desc: '₹0 platform fee' },
            { num: '03', title: 'Track', desc: 'Kitchen to doorstep' },
            { num: '04', title: 'Enjoy', desc: 'Food without the extra' },
          ].map((step) => (
            <div key={step.num} className="flex items-start gap-3">
              <span className="font-mono text-xs font-bold text-delishio-ember pt-0.5">{step.num}</span>
              <div>
                <div className="font-extrabold text-sm text-delishio-ink uppercase tracking-tight">{step.title}</div>
                <div className="text-xs text-delishio-muted mt-0.5">{step.desc}</div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
