'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  ArrowLeft,
  ChevronDown,
  ChevronRight,
  CreditCard,
  Edit3,
  FileText,
  GraduationCap,
  Heart,
  HelpCircle,
  LifeBuoy,
  MapPin,
  MoreVertical,
  RotateCcw,
  Sparkles,
  Store,
  TicketPercent,
  Wallet,
  WalletCards,
  X,
  Check,
} from 'lucide-react';
import {
  COUPON_OFFERS,
  DELHI_LOCATIONS,
  RESTAURANTS,
} from '@/data/marketplaceData';
import { PaymentMethod, useDelishio } from '@/context/DelishioContext';
import { DelishioWordmark } from '@/components/DelishioWordmark';

type ActiveSheet =
  | null
  | 'edit'
  | 'help'
  | 'address'
  | 'payments'
  | 'refunds'
  | 'wallet'
  | 'vouchers'
  | 'favorites'
  | 'statements'
  | 'student';

export const ProfileScreen: React.FC = () => {
  const {
    location,
    setLocation,
    setActiveTab,
    openPartnerModal,
    favorites,
    orders,
    paymentMethod,
    setPaymentMethod,
    applyCoupon,
  } = useDelishio();

  const [name, setName] = useState('Naman Kumar');
  const [phone, setPhone] = useState('+91 - 8810541185');
  const [email, setEmail] = useState('official.nammedia1@gmail.com');
  const [passExpanded, setPassExpanded] = useState(false);
  const [activeSheet, setActiveSheet] = useState<ActiveSheet>(null);
  const [voucherNotice, setVoucherNotice] = useState<string | null>(null);

  const totalOrdersSavings = orders.reduce((sum, ord) => sum + ord.savedVsLegacy, 0);
  const totalSpent = orders.reduce((sum, ord) => sum + ord.total, 0);
  const favKitchens = RESTAURANTS.filter((r) => favorites.includes(r.id));

  return (
    <div className="pb-20 space-y-4">
      {/* 1. HERO PROFILE HEADER BLOCK (Matches reference top card in Delishio Dark Luxury) */}
      <section className="-mx-4 -mt-3 px-4 pt-4 pb-6 rounded-b-[28px] bg-gradient-to-b from-[#3E135B] via-[#311048] to-[#280D3C] border-b border-white/[0.08] shadow-[0_12px_36px_rgba(0,0,0,0.3)]">
        {/* Top Row: Back + Help Pill + Edit More */}
        <div className="flex items-center justify-between gap-2 mb-5">
          <button
            type="button"
            onClick={() => setActiveTab('home')}
            aria-label="Back to Marketplace"
            className="w-9 h-9 rounded-full bg-[#230C33]/65 border border-white/10 flex items-center justify-center text-[#FAF8F5] hover:border-[#FF4D3D] active:scale-95 transition-all"
          >
            <ArrowLeft size={17} />
          </button>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setActiveSheet('help')}
              className="px-3.5 py-1.5 rounded-full bg-[#230C33]/75 border border-white/15 text-xs font-extrabold text-[#FF4D3D] hover:border-[#FF4D3D] transition-colors inline-flex items-center gap-1"
            >
              <HelpCircle size={13} />
              <span>Help</span>
            </button>
            <button
              type="button"
              onClick={() => setActiveSheet('edit')}
              aria-label="Edit profile"
              className="w-8 h-8 rounded-full bg-[#230C33]/60 border border-white/10 flex items-center justify-center text-white/75 hover:text-white"
            >
              <MoreVertical size={15} />
            </button>
          </div>
        </div>

        {/* Name + Contact Metadata */}
        <div className="flex items-end justify-between gap-3">
          <div className="min-w-0">
            <h1 className="text-[24px] font-black tracking-[-0.03em] text-[#FAF8F5] leading-tight truncate">
              {name}
            </h1>
            <div className="font-mono text-xs text-white/65 mt-1">{phone}</div>
            <div className="text-xs text-white/55 truncate mt-0.5">{email}</div>
          </div>

          <button
            type="button"
            onClick={() => setActiveSheet('statements')}
            className="px-2.5 py-1.5 rounded-2xl bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black shadow-lime-glow flex-shrink-0 text-right active:scale-95 transition-transform"
          >
            <div className="text-[8px] uppercase opacity-80">Saved</div>
            <div>₹{totalOrdersSavings}</div>
          </button>
        </div>
      </section>

      {/* 2. DELISHIO PASS / MEMBERSHIP CARD (Like 'one JOIN NOW' accordion card) */}
      <section className="rounded-[24px] bg-[#2F1342] border border-white/[0.08] overflow-hidden">
        <button
          type="button"
          onClick={() => setPassExpanded((p) => !p)}
          className="w-full p-4 text-left flex items-center justify-between gap-3"
        >
          <div className="min-w-0">
            <div className="flex items-center gap-2 mb-1.5">
              <DelishioWordmark variant="light" className="h-4 w-auto" />
              <span className="px-2.5 py-0.5 rounded-full bg-[#FF4D3D] text-white font-mono text-[9px] font-black tracking-wider">
                FOUNDING PASS
              </span>
            </div>
            <div className="text-sm font-extrabold text-[#FAF8F5] leading-snug">
              ₹0 platform fees forever, exact dine-in prices &amp; more!
            </div>
            <div className="text-[11px] text-white/55 mt-0.5">
              Tap to view unlocked founding diner benefits
            </div>
          </div>

          <motion.div
            animate={{ rotate: passExpanded ? 180 : 0 }}
            transition={{ duration: 0.2 }}
            className="w-8 h-8 rounded-full bg-[#230C33] border border-white/10 flex items-center justify-center text-white/75 flex-shrink-0"
          >
            <ChevronDown size={16} />
          </motion.div>
        </button>

        <AnimatePresence>
          {passExpanded && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              className="overflow-hidden border-t border-white/[0.06] bg-[#230C33]/55 px-4 py-3 space-y-2 text-xs"
            >
              <div className="flex items-center gap-2 text-[#C6FF33] font-bold">
                <Check size={14} /> <span>Zero Platform Fee &amp; Zero Packaging Markup</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Check size={14} className="text-[#C6FF33]" />{' '}
                <span>No Rain or Late-Night Surge up to 3 AM</span>
              </div>
              <div className="flex items-center gap-2 text-white/80">
                <Check size={14} className="text-[#C6FF33]" />{' '}
                <span>Direct 10–12% Kitchen Economics Supporting Local Chefs</span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </section>

      {/* 3. 4-COLUMN QUICK ACTION SQUARE TILES */}
      <section aria-label="Quick account shortcuts" className="grid grid-cols-4 gap-2">
        {(
          [
            { id: 'address', label: 'Saved\nAddress', icon: MapPin },
            { id: 'payments', label: 'Payment\nModes', icon: WalletCards },
            { id: 'refunds', label: 'My\nRefunds', icon: RotateCcw },
            { id: 'wallet', label: 'Delishio\nMoney', icon: Wallet },
          ] as { id: ActiveSheet; label: string; icon: React.ComponentType<{ size?: number; className?: string }> }[]
        ).map((tile) => {
          const Icon = tile.icon;
          return (
            <button
              key={tile.id}
              type="button"
              onClick={() => setActiveSheet(tile.id)}
              className="rounded-[20px] bg-[#2F1342] border border-white/[0.08] hover:border-white/25 p-3 flex flex-col items-start justify-between gap-2.5 text-left active:scale-95 transition-all"
            >
              <div className="w-8 h-8 rounded-xl bg-[#230C33] text-[#FAF8F5] flex items-center justify-center border border-white/[0.06]">
                <Icon size={16} className="text-[#FF4D3D]" />
              </div>
              <span className="text-[11px] font-bold text-[#FAF8F5]/90 leading-[1.2] whitespace-pre-line">
                {tile.label}
              </span>
            </button>
          );
        })}
      </section>

      {/* 4. GROUPED BENTO LIST MENU (Matches reference vertical card list) */}
      <section
        aria-label="Account features and rewards"
        className="rounded-[24px] bg-[#2F1342] border border-white/[0.08] divide-y divide-white/[0.06] overflow-hidden"
      >
        <button
          type="button"
          onClick={openPartnerModal}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors text-left"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <Store size={18} className="text-[#FF4D3D] flex-shrink-0" />
            <span className="text-sm font-bold text-[#FAF8F5] truncate">
              For Restaurants • 10–12% Rate
            </span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-black">
              PARTNER
            </span>
            <ChevronRight size={16} className="text-white/40" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveSheet('vouchers')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors text-left"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <TicketPercent size={18} className="text-[#C6FF33] flex-shrink-0" />
            <span className="text-sm font-bold text-[#FAF8F5] truncate">My Vouchers</span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="font-mono text-[10px] font-bold text-white/50">
              {COUPON_OFFERS.length} active
            </span>
            <ChevronRight size={16} className="text-white/40" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveSheet('favorites')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors text-left"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <Heart size={18} className="text-[#FF4D3D] flex-shrink-0" />
            <span className="text-sm font-bold text-[#FAF8F5] truncate">
              Favorite Kitchens
            </span>
          </div>
          <div className="flex items-center gap-2 flex-shrink-0">
            <span className="font-mono text-[10px] font-bold text-[#C6FF33]">
              {favKitchens.length} saved
            </span>
            <ChevronRight size={16} className="text-white/40" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveSheet('statements')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors text-left"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <FileText size={18} className="text-white/75 flex-shrink-0" />
            <span className="text-sm font-bold text-[#FAF8F5] truncate">
              Savings Statements
            </span>
          </div>
          <ChevronRight size={16} className="text-white/40 flex-shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setActiveSheet('student')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors text-left"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <GraduationCap size={18} className="text-white/75 flex-shrink-0" />
            <span className="text-sm font-bold text-[#FAF8F5] truncate">
              Student &amp; Campus Rewards
            </span>
          </div>
          <ChevronRight size={16} className="text-white/40 flex-shrink-0" />
        </button>

        <button
          type="button"
          onClick={() => setActiveSheet('help')}
          className="w-full px-4 py-3.5 flex items-center justify-between gap-3 hover:bg-white/[0.03] transition-colors text-left"
        >
          <div className="flex items-center gap-3.5 min-w-0">
            <LifeBuoy size={18} className="text-white/75 flex-shrink-0" />
            <span className="text-sm font-bold text-[#FAF8F5] truncate">
              Help &amp; Direct Support
            </span>
          </div>
          <ChevronRight size={16} className="text-white/40 flex-shrink-0" />
        </button>
      </section>

      {/* 5. FLOATING PILL BUTTON: BROWSE PAST ORDERS (Matches reference centered dark pill) */}
      <div className="flex justify-center pt-1 pb-2">
        <button
          type="button"
          onClick={() => setActiveTab('orders')}
          className="px-7 py-3 rounded-full bg-[#150420] border border-white/20 text-[#FAF8F5] font-mono text-xs font-black tracking-wider uppercase shadow-[0_10px_28px_rgba(0,0,0,0.5)] hover:border-[#C6FF33] hover:text-[#C6FF33] active:scale-95 transition-all"
        >
          BROWSE PAST ORDERS
        </button>
      </div>

      {/* INTERACTIVE BOTTOM SHEET FOR PROFILE SHORTCUTS */}
      <AnimatePresence>
        {activeSheet && (
          <div
            role="dialog"
            aria-modal="true"
            className="fixed inset-0 z-[60] flex items-end sm:items-center justify-center bg-[#12041C]/80 backdrop-blur-md p-0 sm:p-4"
            onClick={(e) => e.target === e.currentTarget && setActiveSheet(null)}
          >
            <motion.div
              initial={{ y: '100%', opacity: 0.7 }}
              animate={{ y: 0, opacity: 1 }}
              exit={{ y: '100%', opacity: 0 }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="w-full max-w-md bg-[#2F1342] text-[#FAF8F5] border-t sm:border border-white/10 rounded-t-[28px] sm:rounded-[26px] p-5 pb-7 space-y-4 shadow-2xl"
            >
              <div className="flex items-center justify-between">
                <h3 className="text-base font-extrabold tracking-tight capitalize">
                  {activeSheet === 'edit' && 'Edit Profile'}
                  {activeSheet === 'help' && 'Delishio Help & Direct Care'}
                  {activeSheet === 'address' && 'Saved Delivery Addresses'}
                  {activeSheet === 'payments' && 'Preferred Payment Mode'}
                  {activeSheet === 'refunds' && 'My Refunds'}
                  {activeSheet === 'wallet' && 'Delishio Money'}
                  {activeSheet === 'vouchers' && 'My Vouchers & Coupons'}
                  {activeSheet === 'favorites' && 'Favorite Kitchens'}
                  {activeSheet === 'statements' && 'Fee-Savings Ledger'}
                  {activeSheet === 'student' && 'Student & Campus Perks'}
                </h3>
                <button
                  type="button"
                  onClick={() => setActiveSheet(null)}
                  className="w-8 h-8 rounded-full bg-[#230C33] border border-white/10 flex items-center justify-center"
                >
                  <X size={15} />
                </button>
              </div>

              {activeSheet === 'edit' && (
                <div className="space-y-3">
                  <div>
                    <label className="font-mono text-[10px] uppercase text-white/55">
                      Full Name
                    </label>
                    <input
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-[#230C33] border border-white/10 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#FF4D3D]"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] uppercase text-white/55">Phone</label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-[#230C33] border border-white/10 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#FF4D3D]"
                    />
                  </div>
                  <div>
                    <label className="font-mono text-[10px] uppercase text-white/55">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="mt-1 w-full px-3.5 py-2.5 rounded-xl bg-[#230C33] border border-white/10 text-xs text-[#FAF8F5] focus:outline-none focus:border-[#FF4D3D]"
                    />
                  </div>
                  <button
                    type="button"
                    onClick={() => setActiveSheet(null)}
                    className="w-full py-3 rounded-full bg-[#FF4D3D] text-white font-extrabold text-xs shadow-coral-glow flex items-center justify-center gap-1.5"
                  >
                    <Edit3 size={13} /> Save Profile
                  </button>
                </div>
              )}

              {activeSheet === 'address' && (
                <div className="space-y-2">
                  {DELHI_LOCATIONS.map((loc) => {
                    const active = location === loc.id;
                    return (
                      <button
                        key={loc.id}
                        type="button"
                        onClick={() => {
                          setLocation(loc.id);
                          setActiveSheet(null);
                        }}
                        className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between ${
                          active
                            ? 'bg-[#230C33] border-[#C6FF33]'
                            : 'bg-[#230C33]/50 border-white/[0.08]'
                        }`}
                      >
                        <div>
                          <div className="text-xs font-extrabold">{loc.id}</div>
                          <div className="font-mono text-[10px] text-white/55">
                            {loc.zone} • {loc.eta}
                          </div>
                        </div>
                        {active && <Check size={14} className="text-[#C6FF33]" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeSheet === 'payments' && (
                <div className="space-y-2">
                  {(
                    [
                      { id: 'upi', label: 'UPI • GPay / PhonePe / Paytm', sub: 'Zero fee instant settle' },
                      { id: 'card', label: 'Credit / Debit Card', sub: 'Zero convenience surcharge' },
                      { id: 'cod', label: 'Pay on Delivery', sub: 'Cash or UPI QR at door' },
                    ] as { id: PaymentMethod; label: string; sub: string }[]
                  ).map((m) => {
                    const active = paymentMethod === m.id;
                    return (
                      <button
                        key={m.id}
                        type="button"
                        onClick={() => {
                          setPaymentMethod(m.id);
                          setActiveSheet(null);
                        }}
                        className={`w-full p-3 rounded-2xl border text-left flex items-center justify-between ${
                          active
                            ? 'bg-[#230C33] border-[#FF4D3D]'
                            : 'bg-[#230C33]/50 border-white/[0.08]'
                        }`}
                      >
                        <div className="flex items-center gap-3">
                          <CreditCard size={16} className="text-[#FF4D3D]" />
                          <div>
                            <div className="text-xs font-extrabold">{m.label}</div>
                            <div className="text-[10px] text-white/55">{m.sub}</div>
                          </div>
                        </div>
                        {active && <Check size={14} className="text-[#C6FF33]" />}
                      </button>
                    );
                  })}
                </div>
              )}

              {activeSheet === 'refunds' && (
                <div className="rounded-2xl bg-[#230C33] border border-white/[0.08] p-4 space-y-2 text-xs">
                  <div className="font-mono text-[#C6FF33] font-black">0 PENDING REFUNDS</div>
                  <p className="text-white/75 leading-relaxed">
                    Missing or spilled item? Instant 100% refund to original UPI or Delishio Wallet within 15 minutes — zero ticket ping-pong.
                  </p>
                </div>
              )}

              {activeSheet === 'wallet' && (
                <div className="space-y-3">
                  <div className="rounded-2xl bg-[#C6FF33] text-[#230C33] p-4 shadow-lime-glow">
                    <div className="font-mono text-[10px] font-black uppercase">
                      Available Founding Balance
                    </div>
                    <div className="font-mono text-3xl font-black mt-0.5 tabular-price">₹150</div>
                    <div className="text-[11px] font-bold opacity-80 mt-1">
                      Usable alongside ZEROFEES and DELISHIO50 coupons
                    </div>
                  </div>
                </div>
              )}

              {activeSheet === 'vouchers' && (
                <div className="space-y-2 max-h-[55dvh] overflow-y-auto no-scrollbar">
                  {voucherNotice && (
                    <div className="p-2.5 rounded-xl bg-[#230C33] border border-[#C6FF33]/50 text-[#C6FF33] font-mono text-[11px] font-bold text-center">
                      {voucherNotice}
                    </div>
                  )}
                  {COUPON_OFFERS.map((c) => (
                    <div
                      key={c.code}
                      className="rounded-2xl bg-[#230C33] border border-white/[0.08] p-3 flex items-center justify-between gap-3"
                    >
                      <div>
                        <span className="font-mono text-xs font-black text-[#C6FF33]">{c.code}</span>
                        <div className="text-xs font-bold mt-0.5">{c.title}</div>
                        <div className="text-[10px] text-white/55">{c.subtitle}</div>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const res = applyCoupon(c.code);
                          setVoucherNotice(res.message);
                        }}
                        className="px-3 py-1.5 rounded-full bg-[#FF4D3D] text-white font-mono text-[10px] font-black flex-shrink-0"
                      >
                        APPLY
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {activeSheet === 'favorites' && (
                <div className="space-y-2">
                  {favKitchens.length === 0 ? (
                    <div className="rounded-2xl bg-[#230C33] p-5 text-center text-xs text-white/60">
                      Tap the heart on any kitchen to save it here.
                    </div>
                  ) : (
                    favKitchens.map((k) => (
                      <Link
                        key={k.id}
                        href={`/restaurant/${k.id}`}
                        onClick={() => setActiveSheet(null)}
                        className="rounded-2xl bg-[#230C33] border border-white/[0.08] p-2.5 flex items-center gap-3"
                      >
                        <img
                          src={k.heroImage}
                          alt={k.name}
                          className="w-12 h-12 rounded-xl object-cover"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-extrabold truncate">{k.name}</div>
                          <div className="font-mono text-[10px] text-[#C6FF33]">
                            {k.rating} ★ • {k.eta}
                          </div>
                        </div>
                        <ChevronRight size={15} className="text-white/45" />
                      </Link>
                    ))
                  )}
                </div>
              )}

              {activeSheet === 'statements' && (
                <div className="space-y-3 font-mono text-xs">
                  <div className="rounded-2xl bg-[#C6FF33] text-[#230C33] p-4 shadow-lime-glow">
                    <div className="text-[10px] font-black uppercase">Total Fees &amp; Markups Avoided</div>
                    <div className="text-2xl font-black mt-0.5 tabular-price">
                      ₹{totalOrdersSavings}
                    </div>
                  </div>
                  <div className="rounded-2xl bg-[#230C33] border border-white/[0.08] p-3.5 space-y-2">
                    <div className="flex justify-between text-white/75">
                      <span>Completed Orders</span>
                      <span className="font-bold">{orders.length}</span>
                    </div>
                    <div className="flex justify-between text-white/75">
                      <span>Total Paid at Dine-In Rates</span>
                      <span className="font-bold tabular-price">₹{totalSpent}</span>
                    </div>
                    <div className="flex justify-between text-[#C6FF33]">
                      <span>Platform Fees Paid</span>
                      <span className="font-black">₹0</span>
                    </div>
                  </div>
                </div>
              )}

              {activeSheet === 'student' && (
                <div className="rounded-2xl bg-[#230C33] border border-white/[0.08] p-4 space-y-2 text-xs">
                  <div className="inline-flex items-center gap-1.5 font-mono text-[#C6FF33] font-black">
                    <Sparkles size={13} /> NORTH &amp; SOUTH CAMPUS PERKS
                  </div>
                  <p className="text-white/75 leading-relaxed">
                    Verify your `.edu` / college ID soon to unlock midnight group-order drops with extra ₹40 off above ₹199 on top of zero platform fees.
                  </p>
                </div>
              )}

              {activeSheet === 'help' && (
                <div className="space-y-2.5 text-xs">
                  <div className="rounded-2xl bg-[#230C33] border border-white/[0.08] p-3.5">
                    <div className="font-extrabold text-[#FAF8F5]">
                      Why are prices lower than other food apps?
                    </div>
                    <p className="text-white/65 mt-1 leading-relaxed">
                      Kitchens keep ~90% with a flat 10–12% rate, so they list their exact dine-in menu prices with zero inflation.
                    </p>
                  </div>
                  <div className="rounded-2xl bg-[#230C33] border border-white/[0.08] p-3.5">
                    <div className="font-extrabold text-[#FAF8F5]">
                      Need live order assistance?
                    </div>
                    <p className="text-white/65 mt-1">
                      Reach our founding Delhi support team directly at{' '}
                      <span className="text-[#C6FF33] font-mono">support@delishio.namankumar.dev</span>
                    </p>
                  </div>
                </div>
              )}
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

