'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  ChefHat,
  Home,
  MessageSquare,
  Phone,
  RotateCcw,
  ShieldCheck,
  Sparkles,
  Store,
  Bike,
} from 'lucide-react';
import { useDelishio } from '@/context/DelishioContext';

const ORDER_STAGES = [
  { id: 0, title: 'Order Accepted Direct', sub: 'Kitchen received 100% real menu order', icon: ShieldCheck },
  { id: 1, title: 'Chef Fired Fresh', sub: 'Preparing hot with zero surge markup', icon: ChefHat },
  { id: 2, title: 'Partner En Route Direct', sub: 'Rohan is heading straight to your door', icon: Bike },
  { id: 3, title: 'Arrived at Doorstep', sub: 'Enjoy exact dine-in food quality', icon: Home },
];

export default function OrderTrackingPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const { orders, reorderOrder, deliveryInstruction } = useDelishio();

  const orderId = typeof params?.id === 'string' ? params.id : '';

  const order = useMemo(
    () => orders.find((o) => o.id === orderId) ?? orders[0],
    [orders, orderId]
  );

  // Live orders default to Stage 2 ("En Route"), past orders show completed Stage 3
  const [stageIndex, setStageIndex] = useState(order?.isLive ? 2 : 3);
  const [contactToast, setContactToast] = useState<string | null>(null);

  if (!order) return null;

  const isCompleted = stageIndex >= 3;

  const triggerContactToast = (msg: string) => {
    setContactToast(msg);
    setTimeout(() => setContactToast(null), 2200);
  };

  const handleReorder = () => {
    reorderOrder(order.id);
    router.push('/checkout');
  };

  return (
    <div className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] pb-28">
      {/* Top Sticky Navigation */}
      <header className="sticky top-0 z-30 bg-[#230C33]/94 backdrop-blur-xl border-b border-white/[0.06] px-4 py-3">
        <div className="max-w-md md:max-w-xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.push('/marketplace')}
              aria-label="Back to marketplace"
              className="w-9 h-9 rounded-full bg-[#2F1342] border border-white/[0.08] flex items-center justify-center hover:border-[#FF4D3D] active:scale-95 transition-all"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-sm font-extrabold tracking-tight leading-none">
                Order #{order.id}
              </h1>
              <span className="font-mono text-[10px] text-[#C6FF33]">
                {order.restaurantName} • {isCompleted ? 'Delivered' : order.eta}
              </span>
            </div>
          </div>

          <Link
            href={`/restaurant/${order.restaurantId}`}
            className="px-3 py-1.5 rounded-full bg-[#2F1342] border border-white/[0.08] text-[11px] font-bold text-[#FAF8F5] hover:border-[#FF4D3D]"
          >
            View Menu
          </Link>
        </div>
      </header>

      <main className="max-w-md md:max-w-xl mx-auto px-4 pt-4 space-y-4">
        {/* 1. ANIMATED DARK-PLUM NEIGHBORHOOD ROUTE MAP */}
        <section className="relative h-52 rounded-[26px] bg-[#2A0E3F] border border-white/[0.08] overflow-hidden shadow-xl">
          {/* Stylized Vector Street Grid */}
          <svg
            viewBox="0 0 400 220"
            className="w-full h-full opacity-95"
            preserveAspectRatio="xMidYMid slice"
          >
            {/* City block subtle fills */}
            <rect width="400" height="220" fill="#270D3A" />
            <g stroke="rgba(255,255,255,0.06)" strokeWidth="6" fill="none">
              <path d="M-20 45 L420 75" />
              <path d="M-20 135 L420 110" />
              <path d="M65 -10 L40 230" />
              <path d="M195 -10 L175 230" />
              <path d="M315 -10 L335 230" />
            </g>

            {/* Glowing Route Path (Kitchen -> Home) */}
            <path
              d="M 78 152 Q 165 65, 225 112 T 325 70"
              fill="none"
              stroke="rgba(255, 77, 61, 0.28)"
              strokeWidth="8"
              strokeLinecap="round"
            />
            <motion.path
              d="M 78 152 Q 165 65, 225 112 T 325 70"
              fill="none"
              stroke="url(#routeGrad)"
              strokeWidth="4"
              strokeDasharray="8 6"
              strokeLinecap="round"
              animate={{ strokeDashoffset: [28, 0] }}
              transition={{ duration: 1.4, repeat: Infinity, ease: 'linear' }}
            />
            <defs>
              <linearGradient id="routeGrad" x1="0%" y1="0%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#FF4D3D" />
                <stop offset="100%" stopColor="#C6FF33" />
              </linearGradient>
            </defs>
          </svg>

          {/* Kitchen Origin Pin */}
          <div className="absolute left-[14%] bottom-[22%] flex flex-col items-center">
            <div className="w-9 h-9 rounded-2xl bg-[#230C33] border-2 border-[#FF4D3D] flex items-center justify-center text-[#FF4D3D] shadow-lg">
              <Store size={15} />
            </div>
            <span className="mt-1 px-2 py-0.5 rounded-full bg-[#230C33]/90 font-mono text-[9px] font-bold text-[#FAF8F5]">
              Kitchen
            </span>
          </div>

          {/* Pulsing En-Route Scooter Rider Marker */}
          {!isCompleted && (
            <motion.div
              animate={{
                x: [0, 14, 0],
                y: [0, -8, 0],
              }}
              transition={{ duration: 3.2, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute left-[46%] top-[41%] -translate-x-1/2 -translate-y-1/2 flex flex-col items-center"
            >
              <div className="relative">
                <span className="absolute -inset-2 rounded-full bg-[#FF4D3D]/35 animate-ping" />
                <div className="relative w-10 h-10 rounded-full bg-[#FF4D3D] text-white border-2 border-[#FAF8F5] flex items-center justify-center shadow-coral-glow">
                  <Bike size={16} />
                </div>
              </div>
            </motion.div>
          )}

          {/* Customer Home Destination Pin */}
          <div className="absolute right-[13%] top-[20%] flex flex-col items-center">
            <div className="w-9 h-9 rounded-2xl bg-[#C6FF33] text-[#230C33] border-2 border-[#230C33] flex items-center justify-center shadow-lime-glow">
              <Home size={15} />
            </div>
            <span className="mt-1 px-2 py-0.5 rounded-full bg-[#230C33]/90 font-mono text-[9px] font-bold text-[#C6FF33]">
              You
            </span>
          </div>

          {/* Top Floating ETA Status Pill */}
          <div className="absolute top-3 left-3 right-3 flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#230C33]/90 backdrop-blur-md border border-white/15 font-mono text-[10px] font-black text-[#C6FF33]">
              <span className="w-2 h-2 rounded-full bg-[#C6FF33]" />
              {isCompleted ? 'DELIVERED DIRECT' : 'ON TIME • ~16 MINS'}
            </span>

            <button
              type="button"
              onClick={() => setStageIndex((s) => (s + 1) % 4)}
              className="px-2.5 py-1 rounded-full bg-[#2F1342]/90 border border-white/15 font-mono text-[9px] font-bold text-white/75 hover:text-white"
            >
              Demo Next Stage
            </button>
          </div>
        </section>

        {/* 2. 4-STEP ORDER TIMELINE */}
        <section className="rounded-[24px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-3.5">
          <div className="text-[10px] font-mono uppercase tracking-wider text-white/55 font-bold">
            LIVE ORDER STATUS
          </div>

          <div className="space-y-3">
            {ORDER_STAGES.map((stage, idx) => {
              const Icon = stage.icon;
              const done = idx < stageIndex || (idx === 3 && stageIndex === 3);
              const active = idx === stageIndex && idx < 3;
              return (
                <div key={stage.id} className="flex items-start gap-3">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border transition-all ${
                      done
                        ? 'bg-[#C6FF33] border-[#C6FF33] text-[#230C33]'
                        : active
                          ? 'bg-[#FF4D3D] border-[#FF4D3D] text-white shadow-coral-glow'
                          : 'bg-[#230C33] border-white/10 text-white/35'
                    }`}
                  >
                    {done ? <Check size={14} strokeWidth={3} /> : <Icon size={14} />}
                  </div>

                  <div className="flex-1 min-w-0 pt-0.5">
                    <div
                      className={`text-xs font-extrabold ${
                        done || active ? 'text-[#FAF8F5]' : 'text-white/40'
                      }`}
                    >
                      {stage.title}
                    </div>
                    <div className="text-[11px] text-white/55">{stage.sub}</div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

        {/* 3. DIRECT RIDER & DROP INSTRUCTIONS */}
        <section className="rounded-[24px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-3">
          <div className="flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-11 h-11 rounded-2xl bg-[#230C33] border border-white/10 overflow-hidden flex-shrink-0">
                <img
                  src="/images/delishio-loader-cloche.jpg"
                  alt="Rohan Verma"
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="min-w-0">
                <div className="text-xs font-extrabold text-[#FAF8F5] truncate">
                  Rohan Verma • Direct Partner
                </div>
                <div className="font-mono text-[10px] text-[#C6FF33] truncate">
                  4.9 ★ • Insulated Hot Bag
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 flex-shrink-0">
              <button
                type="button"
                onClick={() => triggerContactToast('Dialing Rohan (+91 ••••• 4821)...')}
                aria-label="Call rider"
                className="w-9 h-9 rounded-full bg-[#230C33] border border-white/15 flex items-center justify-center text-[#C6FF33] active:scale-90 transition-transform"
              >
                <Phone size={15} />
              </button>
              <button
                type="button"
                onClick={() => triggerContactToast('Direct message pinged to rider!')}
                aria-label="Message rider"
                className="w-9 h-9 rounded-full bg-[#230C33] border border-white/15 flex items-center justify-center text-[#FF4D3D] active:scale-90 transition-transform"
              >
                <MessageSquare size={15} />
              </button>
            </div>
          </div>

          {contactToast && (
            <div className="rounded-xl bg-[#230C33] border border-[#C6FF33]/40 px-3 py-2 font-mono text-[11px] font-bold text-[#C6FF33] text-center">
              {contactToast}
            </div>
          )}

          <div className="rounded-xl bg-[#230C33]/75 px-3 py-2 text-[11px] text-white/65">
            Drop Note: <span className="text-[#FAF8F5] font-semibold">{deliveryInstruction}</span>
          </div>
        </section>

        {/* 4. ITEMIZED TRANSPARENT RECEIPT & SAVINGS */}
        <section className="rounded-[24px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-2.5 font-mono text-xs">
          <div className="flex items-center justify-between pb-2 border-b border-dashed border-white/15">
            <span className="text-[10px] uppercase tracking-wider text-white/55 font-bold">
              FAIR RECEIPT
            </span>
            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] text-[10px] font-black shadow-lime-glow">
              <Sparkles size={10} /> Saved ₹{order.savedVsLegacy}
            </span>
          </div>

          <div className="font-sans text-xs font-semibold text-[#FAF8F5] py-1">
            {order.itemsSummary}
          </div>

          <div className="flex justify-between text-white/75">
            <span>Item Total (Exact Menu Price)</span>
            <span className="font-bold tabular-price">₹{order.subtotal}</span>
          </div>

          {order.couponDiscount > 0 && (
            <div className="flex justify-between text-[#C6FF33]">
              <span>Coupon ({order.couponCode})</span>
              <span className="font-bold tabular-price">-₹{order.couponDiscount}</span>
            </div>
          )}

          <div className="flex justify-between text-white/75">
            <span>Platform &amp; Packaging Fee</span>
            <span className="font-black text-[#C6FF33]">₹0</span>
          </div>

          <div className="pt-2 border-t border-dashed border-white/15 flex justify-between text-sm font-black text-[#FAF8F5]">
            <span>Paid ({order.paymentMethod})</span>
            <span className="text-[#FF4D3D] tabular-price">₹{order.total}</span>
          </div>
        </section>
      </main>

      {/* Fixed Bottom Reorder Pill */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-[#230C33] via-[#230C33]/92 to-transparent">
        <div className="max-w-md mx-auto">
          <button
            type="button"
            onClick={handleReorder}
            className="w-full py-3.5 px-5 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-extrabold text-sm flex items-center justify-center gap-2 shadow-coral-glow active:scale-97 transition-all"
          >
            <RotateCcw size={15} />
            <span>Reorder These Items</span>
          </button>
        </div>
      </div>
    </div>
  );
}
