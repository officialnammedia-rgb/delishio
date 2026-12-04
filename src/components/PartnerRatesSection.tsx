import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight, TrendingUp, CheckCircle2, Ban, BadgePercent, Store } from 'lucide-react';
import { playTactileClick } from '../utils/sound';
import { DelishioLogo } from './DelishioLogo';
import { RoundSealSticker, AcrylicStandProp } from './DelishioCreatives';

interface PartnerRatesSectionProps {
  onOpenPartnerModal: () => void;
}

const PRESETS = [
  { id: 'cafe', label: 'Neighborhood Cafe', orders: 200, aov: 350 },
  { id: 'kitchen', label: 'Busy Kitchen', orders: 400, aov: 500 },
  { id: 'cloud', label: 'Cloud Hub', orders: 1000, aov: 550 },
];

function formatINR(amount: number): string {
  return `₹${Math.round(amount).toLocaleString('en-IN')}`;
}

function formatCompactLakhs(amount: number): string {
  if (amount >= 100000) {
    const lakhs = amount / 100000;
    return `₹${lakhs.toFixed(lakhs >= 10 ? 1 : 2)}L`;
  }
  return formatINR(amount);
}

export const PartnerRatesSection: React.FC<PartnerRatesSectionProps> = ({
  onOpenPartnerModal,
}) => {
  const [monthlyOrders, setMonthlyOrders] = useState(400);
  const [avgOrderValue, setAvgOrderValue] = useState(500);

  // Annual numbers
  const annualGross = monthlyOrders * avgOrderValue * 12;

  // Traditional apps take 30-40% (blended benchmark 35%) -> Kitchen keeps 65%
  const otherAppCutMid = annualGross * 0.35;
  const otherTakeHomeMid = annualGross - otherAppCutMid;

  // Delishio takes 10-12% (low 10% = 90% kept; high 12% = 88% kept; blended 11% = 89% kept)
  const delishioFeeMid = annualGross * 0.11;
  const delishioTakeHomeMid = annualGross - delishioFeeMid;
  const delishioMaxTakeHome = annualGross * 0.9; // at 10% rate -> 90% taken home

  const annualProfitSaved = delishioTakeHomeMid - otherTakeHomeMid;

  const activePreset = PRESETS.find(
    (p) => p.orders === monthlyOrders && p.aov === avgOrderValue
  )?.id;

  return (
    <section
      id="partner-rates"
      className="relative w-full py-16 sm:py-24 lg:py-28 travertine-surface text-delishio-ink border-b border-black/[0.06] overflow-hidden"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Top Section Tagline */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#230C33] text-delishio-lime text-[11px] font-mono uppercase tracking-widest font-extrabold mb-4 shadow-sm">
              <BadgePercent size={13} />
              <span>Built For Restaurants & Kitchens</span>
            </div>
            <h2 className="text-[36px] min-[400px]:text-4xl sm:text-5xl lg:text-6xl font-black tracking-[-0.04em] leading-[0.96] text-delishio-ink">
              10–12% flat rate. <br />
              <span className="text-delishio-ember">Restaurants take 90% home.</span>
            </h2>
          </div>

          <p className="text-sm sm:text-base text-delishio-muted max-w-md leading-relaxed font-medium">
            Stop surrendering <strong className="text-delishio-ink">30–40% of every dish</strong> to aggregator commissions, ad taxes, and forced discounting. More revenue stays in your kitchen—month after month, year after year.
          </p>
        </div>

        {/* Main Brand Framework Grid: Tactile Studio Poster Creative + Live Profit Calculator */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-stretch">
          {/* LEFT: Tactile Studio Poster + Seal + Coral Acrylic Stand (Brand Kit Framework) */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-5 relative flex flex-col justify-between"
          >
            {/* Studio Poster Surface */}
            <div className="relative rounded-[28px] sm:rounded-[34px] bg-[#230C33] text-white p-6 sm:p-8 studio-shadow border border-white/10 overflow-visible">
              {/* Top Wordmark Row */}
              <div className="flex items-center justify-between gap-3 mb-7 sm:mb-9">
                <DelishioLogo variant="light" className="h-7 sm:h-8 w-auto" />
                <span className="px-2.5 py-1 rounded-full bg-white/10 border border-white/15 font-mono text-[10px] uppercase tracking-widest text-white/80 font-bold whitespace-nowrap">
                  Partner Rate Card
                </span>
              </div>

              {/* Bold Editorial Poster Claim */}
              <h3 className="text-3xl min-[400px]:text-4xl sm:text-[42px] font-black tracking-[-0.04em] leading-[0.98] text-white mb-4">
                Keep up to <br />
                <span className="text-delishio-lime">90%</span> of every <br />
                order.
              </h3>

              <p className="text-sm sm:text-base font-bold text-[#FF4D3D] leading-snug max-w-xs mb-6">
                Flat 10–12% partner fee — not 30–40% like others. No forced promos. No menu markups.
              </p>

              {/* Mini Visual Rate Split */}
              <div className="space-y-3 mb-7 p-4 rounded-2xl bg-black/25 border border-white/10">
                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1.5">
                    <span className="text-white/90 font-bold">DELISHIO (10–12% FEE)</span>
                    <span className="text-delishio-lime font-extrabold">88–90% YOURS</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/10 overflow-hidden flex">
                    <div className="h-full bg-delishio-lime w-[89%] rounded-l-full" />
                    <div className="h-full bg-white/30 w-[11%]" />
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-[11px] font-mono mb-1.5">
                    <span className="text-white/55">OTHER APPS (30–40% CUT)</span>
                    <span className="text-[#FF4D3D] font-bold">ONLY 60–70%</span>
                  </div>
                  <div className="h-3 rounded-full bg-white/10 overflow-hidden flex">
                    <div className="h-full bg-white/35 w-[65%] rounded-l-full" />
                    <div className="h-full bg-[#FF4D3D]/80 w-[35%]" />
                  </div>
                </div>
              </div>

              {/* Lime Action Stamp Inside Poster */}
              <button
                onClick={() => {
                  playTactileClick('pop');
                  onOpenPartnerModal();
                }}
                className="group inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-delishio-lime hover:bg-white text-[#230C33] font-extrabold text-xs sm:text-sm tracking-tight transition-all shadow-md active:scale-95"
              >
                <span>Partner with</span>
                <DelishioLogo variant="dark" className="h-4 w-auto" />
                <ArrowUpRight size={14} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </button>

              {/* Floating Die-Cut Circular Stamp (Top-Right Overlapping Corner on Tablet/Laptop) */}
              <div className="hidden sm:block absolute -top-5 -right-5 z-20 rotate-6">
                <RoundSealSticker
                  topText="Keep 90% Home"
                  bottomText="10-12% RATE • ZERO MARKUP"
                  centerLabel="90%"
                  showWordmark={false}
                  tone="lime"
                  size="sm"
                  rotate
                />
              </div>
            </div>

            {/* Layered Lower Prop Strip: Electric Coral Folded Acrylic Stand + Seal Preview */}
            <div className="mt-5 grid grid-cols-1 min-[420px]:grid-cols-12 gap-4 items-center">
              <div className="min-[420px]:col-span-7">
                <AcrylicStandProp
                  kicker="Annual Compound Gain"
                  headline="Reclaim 20–28% Margin"
                />
              </div>
              <div className="min-[420px]:col-span-5 flex justify-center sm:hidden">
                <RoundSealSticker
                  topText="Keep 90% Home"
                  bottomText="10-12% RATE • ZERO MARKUP"
                  centerLabel="90%"
                  showWordmark={false}
                  tone="lime"
                  size="sm"
                />
              </div>
              <div className="hidden sm:flex min-[420px]:col-span-5 p-4 rounded-2xl bg-white/90 border border-black/[0.08] studio-shadow flex-col justify-center">
                <div className="text-[10px] font-mono uppercase tracking-wider text-delishio-muted font-bold">
                  Direct Settlement
                </div>
                <div className="text-lg font-black text-delishio-ink mt-0.5">Weekly Payouts</div>
                <div className="text-xs text-delishio-ember font-bold mt-0.5">No hidden ad deductions</div>
              </div>
            </div>
          </motion.div>

          {/* RIGHT: Interactive Annual Revenue & Profit Saved Calculator */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.55 }}
            className="lg:col-span-7 rounded-[28px] sm:rounded-[34px] bg-white border border-black/[0.08] p-5 sm:p-8 studio-shadow flex flex-col justify-between"
          >
            <div>
              {/* Calculator Header & Quick Presets */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-black/[0.07]">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-delishio-ember font-bold">
                    <TrendingUp size={13} />
                    <span>Yearly Profit Calculator</span>
                  </div>
                  <h3 className="text-xl sm:text-2xl font-black tracking-tight text-delishio-ink mt-1">
                    See how much extra profit you keep every year
                  </h3>
                </div>
              </div>

              {/* Outlet Presets */}
              <div className="mt-4 flex flex-wrap items-center gap-2">
                {PRESETS.map((preset) => {
                  const selected = activePreset === preset.id;
                  return (
                    <button
                      key={preset.id}
                      type="button"
                      onClick={() => {
                        playTactileClick('tab');
                        setMonthlyOrders(preset.orders);
                        setAvgOrderValue(preset.aov);
                      }}
                      className={`inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-bold transition-all border ${
                        selected
                          ? 'bg-[#230C33] text-white border-[#230C33] shadow-sm'
                          : 'bg-delishio-bg text-delishio-muted border-black/10 hover:text-delishio-ink'
                      }`}
                    >
                      <Store size={12} />
                      <span>{preset.label}</span>
                    </button>
                  );
                })}
              </div>

              {/* Dual Range Controls */}
              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
                <div className="p-4 rounded-2xl bg-delishio-bg border border-black/[0.06]">
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <label htmlFor="orders-slider" className="text-delishio-muted font-bold uppercase">
                      Monthly Orders
                    </label>
                    <span className="text-base font-black text-delishio-ink">
                      {monthlyOrders.toLocaleString('en-IN')}/mo
                    </span>
                  </div>
                  <input
                    id="orders-slider"
                    type="range"
                    min={100}
                    max={2000}
                    step={50}
                    value={monthlyOrders}
                    onChange={(e) => setMonthlyOrders(Number(e.target.value))}
                    className="w-full accent-[#FF4D3D] cursor-pointer h-2 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-delishio-muted mt-1">
                    <span>100</span>
                    <span>1,000</span>
                    <span>2,000</span>
                  </div>
                </div>

                <div className="p-4 rounded-2xl bg-delishio-bg border border-black/[0.06]">
                  <div className="flex items-center justify-between text-xs font-mono mb-2">
                    <label htmlFor="aov-slider" className="text-delishio-muted font-bold uppercase">
                      Avg Order Bill
                    </label>
                    <span className="text-base font-black text-delishio-ink">
                      {formatINR(avgOrderValue)}
                    </span>
                  </div>
                  <input
                    id="aov-slider"
                    type="range"
                    min={250}
                    max={1200}
                    step={50}
                    value={avgOrderValue}
                    onChange={(e) => setAvgOrderValue(Number(e.target.value))}
                    className="w-full accent-[#FF4D3D] cursor-pointer h-2 rounded-lg"
                  />
                  <div className="flex justify-between text-[10px] font-mono text-delishio-muted mt-1">
                    <span>₹250</span>
                    <span>₹700</span>
                    <span>₹1,200</span>
                  </div>
                </div>
              </div>

              {/* Head-to-Head Annual Payout Grid */}
              <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                {/* Aggregator Column */}
                <div className="p-4 rounded-2xl bg-red-50/75 border border-red-200/80">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-red-700 mb-1">
                    <span className="inline-flex items-center gap-1">
                      <Ban size={12} /> OTHER APPS (30–40%)
                    </span>
                    <span>~35% AVG</span>
                  </div>
                  <div className="text-2xl font-black text-delishio-ink">
                    {formatCompactLakhs(otherTakeHomeMid)}
                    <span className="text-xs font-mono text-delishio-muted font-semibold"> / yr kept</span>
                  </div>
                  <div className="text-xs text-red-700 font-semibold mt-1">
                    {formatCompactLakhs(otherAppCutMid)} lost in app commissions
                  </div>
                </div>

                {/* Delishio Column */}
                <div className="p-4 rounded-2xl bg-[#230C33] text-white border border-[#230C33]">
                  <div className="flex items-center justify-between text-[11px] font-mono font-bold text-delishio-lime mb-1">
                    <span className="inline-flex items-center gap-1">
                      <CheckCircle2 size={12} /> DELISHIO (10–12%)
                    </span>
                    <span>UP TO 90%</span>
                  </div>
                  <div className="text-2xl font-black text-white">
                    {formatCompactLakhs(delishioTakeHomeMid)}–{formatCompactLakhs(delishioMaxTakeHome)}
                    <span className="text-xs font-mono text-white/65 font-semibold"> / yr</span>
                  </div>
                  <div className="text-xs text-white/75 font-medium mt-1">
                    On {formatCompactLakhs(annualGross)} annual food sales
                  </div>
                </div>
              </div>
            </div>

            {/* Hero Electric Lime Profit Vault Footer */}
            <div className="mt-5 p-5 sm:p-6 rounded-3xl bg-delishio-lime text-[#230C33] flex flex-col sm:flex-row sm:items-center justify-between gap-4 border border-black/10">
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider font-extrabold text-[#230C33]/80">
                  Extra Annual Profit Saved With Delishio
                </div>
                <div className="text-3xl sm:text-4xl font-black tracking-tight mt-0.5">
                  +{formatINR(annualProfitSaved)}
                  <span className="text-sm sm:text-base font-bold ml-1.5">/ year</span>
                </div>
                <div className="text-xs font-semibold text-[#230C33]/80 mt-1">
                  Compounds every year into kitchen profit, staff raises, or expansion.
                </div>
              </div>

              <button
                onClick={() => {
                  playTactileClick('pop');
                  onOpenPartnerModal();
                }}
                className="group self-start sm:self-auto inline-flex items-center gap-3 pl-5 pr-2 py-2.5 rounded-full bg-[#230C33] hover:bg-delishio-ember text-white font-extrabold text-xs sm:text-sm whitespace-nowrap transition-all shadow-md active:scale-95"
              >
                <span>Lock 10–12% Rate</span>
                <span className="w-8 h-8 rounded-full bg-delishio-lime text-[#230C33] group-hover:bg-white flex items-center justify-center transition-transform group-hover:rotate-12">
                  <ArrowUpRight size={15} />
                </span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
