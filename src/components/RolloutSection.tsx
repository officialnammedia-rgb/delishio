import React from 'react';
import { MapPin, Sparkles } from 'lucide-react';
import { DelishioLogo } from './DelishioLogo';
import { RoundSealSticker, AcrylicStandProp } from './DelishioCreatives';

export const RolloutSection: React.FC = () => {
  const phases = [
    {
      badge: 'NOW • PHASE 01',
      city: 'West Delhi Pilot',
      areas: 'Rajouri Garden, Punjabi Bagh, Janakpuri, Paschim Vihar',
      status: '10–12% Partner Onboarding Live',
      active: true,
    },
    {
      badge: 'NEXT • PHASE 02',
      city: 'Delhi NCR & Noida',
      areas: 'Noida, South Delhi, Gurugram & Central Delhi',
      status: 'Pre-Registration Open',
      active: false,
    },
    {
      badge: 'EXPANDING • PHASE 03',
      city: 'Bengaluru & Tier 1',
      areas: 'Bengaluru, Mumbai, Hyderabad & Pune',
      status: 'Waitlist Open',
      active: false,
    },
  ];

  return (
    <section id="rollout" className="relative w-full py-16 sm:py-24 lg:py-28 travertine-surface text-delishio-ink">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-5 sm:gap-6 mb-10 sm:mb-12">
          <div>
            <div className="inline-flex items-center gap-2 text-xs font-mono uppercase tracking-widest text-delishio-ember font-semibold mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-delishio-ember animate-ping" />
              <span>Pilot Rollout & Partner Brand Kit</span>
            </div>
            <h2 className="text-[32px] min-[400px]:text-4xl sm:text-5xl font-black tracking-tight leading-tight">
              Starting in West Delhi. <br />
              Built for all of India.
            </h2>
          </div>

          <p className="text-sm sm:text-base text-delishio-muted max-w-md leading-relaxed">
            Founding kitchens lock in our <strong className="text-delishio-ink">10–12% flat partner rate</strong> plus a physical in-store counter & packaging creative kit—shipped free before launch.
          </p>
        </div>

        {/* 3 Clean Metro Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-5">
          {phases.map((p) => (
            <div
              key={p.city}
              className={`p-5 sm:p-6 lg:p-7 rounded-3xl border transition-all flex flex-col justify-between ${
                p.active
                  ? 'sm:col-span-2 lg:col-span-1 bg-[#230C33] text-white border-[#230C33] studio-shadow'
                  : 'bg-white/85 text-delishio-ink border-black/[0.08] shadow-sm'
              }`}
            >
              <div>
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span
                    className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-full font-extrabold whitespace-nowrap ${p.active
                      ? 'bg-delishio-lime text-delishio-limeInk'
                      : 'bg-black/[0.05] text-delishio-muted'
                      }`}
                  >
                    {p.badge}
                  </span>
                  <MapPin size={15} className={`flex-shrink-0 ${p.active ? 'text-[#FF4D3D]' : 'text-delishio-muted'}`} />
                </div>

                <h3 className={`text-xl font-black tracking-tight ${p.active ? 'text-white' : 'text-delishio-ink'}`}>
                  {p.city}
                </h3>
                <p className={`text-xs sm:text-sm mt-1.5 leading-relaxed ${p.active ? 'text-white/75' : 'text-delishio-muted'}`}>
                  {p.areas}
                </p>
              </div>

              <div className={`mt-6 pt-4 border-t flex items-center gap-2 ${p.active ? 'border-white/15' : 'border-black/[0.06]'}`}>
                <span
                  className={`w-2 h-2 rounded-full flex-shrink-0 ${p.active ? 'bg-delishio-lime animate-pulse' : 'bg-[#230C33]/20'
                    }`}
                />
                <span className={`text-xs font-mono font-medium ${p.active ? 'text-delishio-lime font-bold' : 'text-delishio-ink'}`}>
                  {p.status}
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Founding Partner Physical Kit Showcase (Matching Uploaded Studio Brand Kit!) */}
        <div className="mt-10 sm:mt-12 rounded-[28px] sm:rounded-[34px] bg-white/85 border border-black/[0.08] p-5 sm:p-8 studio-shadow">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-6">
            <div>
              <div className="inline-flex items-center gap-1.5 text-[11px] font-mono uppercase tracking-widest text-delishio-ember font-bold">
                <Sparkles size={13} />
                <span>Free Physical Merch For Founding Restaurants</span>
              </div>
              <h3 className="text-lg sm:text-xl font-black tracking-tight text-delishio-ink mt-1">
                Every partner kitchen receives our full counter & box branding kit
              </h3>
            </div>
            <span className="self-start sm:self-auto px-3 py-1 rounded-full bg-delishio-lime text-delishio-limeInk font-mono text-[11px] font-extrabold whitespace-nowrap">
              ₹0 Kit Cost • West Delhi
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5 items-center">
            {/* Prop 1: Deep Plum In-Store Poster */}
            <div className="rounded-2xl bg-[#230C33] text-white p-5 studio-shadow border border-white/10">
              <DelishioLogo variant="light" className="h-5 w-auto mb-3" />
              <div className="text-lg font-black leading-tight">Keep up to 90% of every order.</div>
              <div className="text-xs font-bold text-[#FF4D3D] mt-1">
                Flat 10–12% rate • Zero markups
              </div>
              <div className="mt-3 inline-block px-2.5 py-1 rounded-full bg-delishio-lime text-[#230C33] text-[10px] font-mono font-extrabold">
                In-Store Counter Card
              </div>
            </div>

            {/* Prop 2: Electric Lime Bag & Window Seal */}
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-delishio-bg border border-black/[0.06]">
              <RoundSealSticker
                topText="Order us on"
                bottomText="SAME MENU PRICE • ₹0 FEE"
                tone="lime"
                size="sm"
                className="flex-shrink-0"
              />
              <div className="min-w-0">
                <div className="text-sm font-black text-delishio-ink">Packaging & Window Seals</div>
                <p className="text-xs text-delishio-muted mt-1 leading-relaxed">
                  Die-cut waterproof Electric Lime decals for takeaway boxes and storefront glass.
                </p>
              </div>
            </div>

            {/* Prop 3: Electric Coral Acrylic Tabletop Stand */}
            <AcrylicStandProp
              kicker="Tabletop Display"
              headline="Scan & Order Direct"
            />
          </div>
        </div>

        {/* Crisp 1-line Founder Note */}
        <div className="mt-6 sm:mt-8 p-5 sm:p-7 rounded-3xl bg-white/75 border border-black/[0.06] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <p className="text-sm sm:text-base font-medium text-delishio-ink max-w-2xl">
            “Food delivery changed how India eats. The next chapter lets kitchens take ~90% home while diners pay honest menu prices.”
          </p>
          <span className="text-xs font-mono uppercase tracking-wider text-delishio-ember font-bold whitespace-nowrap">
            Team Delishio • Delhi
          </span>
        </div>
      </div>
    </section>
  );
};
