'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ChevronRight,
  Clock,
  Navigation,
  RotateCcw,
  Sparkles,
} from 'lucide-react';
import { useDelishio } from '@/context/DelishioContext';

export const OrdersScreen: React.FC = () => {
  const router = useRouter();
  const { orders, reorderOrder } = useDelishio();

  const totalOrdersSavings = orders.reduce((sum, ord) => sum + ord.savedVsLegacy, 0);
  const liveOrder = orders.find((o) => o.isLive);

  const handleReorder = (orderId: string) => {
    reorderOrder(orderId);
    router.push('/checkout');
  };

  return (
    <div className="pt-4 space-y-4 pb-16">
      {/* 1. LIFETIME FEE SAVINGS CARD */}
      <section className="rounded-[24px] bg-[#C6FF33] text-[#230C33] p-4 shadow-lime-glow flex items-center justify-between gap-3">
        <div>
          <div className="text-[10px] font-mono font-black uppercase tracking-wider">
            Total Saved Across {orders.length} {orders.length === 1 ? 'Order' : 'Orders'}
          </div>
          <div className="font-mono text-3xl font-black tabular-price mt-0.5">
            ₹{totalOrdersSavings}
          </div>
          <div className="text-[11px] font-bold text-[#230C33]/80">
            Zero platform fees + direct dine-in pricing
          </div>
        </div>
        <div className="w-11 h-11 rounded-2xl bg-[#230C33] text-[#C6FF33] flex items-center justify-center flex-shrink-0">
          <Sparkles size={20} />
        </div>
      </section>

      {/* 2. ACTIVE LIVE ORDER SPOTLIGHT CARD */}
      {liveOrder && (
        <section className="rounded-[24px] bg-gradient-to-br from-[#3C1459] to-[#2B0E40] border border-[#FF4D3D]/50 p-4 space-y-3 shadow-[0_12px_32px_rgba(255,77,61,0.18)]">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 font-mono text-[10px] font-black text-[#C6FF33]">
              <span className="w-2 h-2 rounded-full bg-[#C6FF33] animate-ping" />
              LIVE TRACKING • #{liveOrder.id}
            </span>
            <span className="font-mono text-[11px] font-bold text-[#FAF8F5]">
              {liveOrder.eta}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <img
              src={liveOrder.image}
              alt={liveOrder.restaurantName}
              className="w-14 h-14 rounded-2xl object-cover border border-white/10"
            />
            <div className="flex-1 min-w-0">
              <div className="text-sm font-extrabold text-[#FAF8F5] truncate">
                {liveOrder.restaurantName}
              </div>
              <div className="text-xs text-white/70 truncate mt-0.5">
                {liveOrder.itemsSummary}
              </div>
            </div>
          </div>

          {/* Animated Progress Bar */}
          <div className="h-1.5 rounded-full bg-[#230C33] overflow-hidden">
            <motion.div
              initial={{ width: '35%' }}
              animate={{ width: ['45%', '72%', '62%'] }}
              transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
              className="h-full rounded-full bg-gradient-to-r from-[#FF4D3D] to-[#C6FF33]"
            />
          </div>

          <Link
            href={`/orders/${liveOrder.id}`}
            className="w-full py-3 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-extrabold text-xs tracking-wide flex items-center justify-center gap-2 shadow-coral-glow active:scale-95 transition-all"
          >
            <Navigation size={14} />
            <span>Open Live Order Tracker</span>
          </Link>
        </section>
      )}

      {/* 3. ORDER HISTORY & ONE-TAP REORDER */}
      <section className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
            Order History
          </h3>
          <span className="font-mono text-[10px] text-white/50">
            Tap any order for receipt &amp; map
          </span>
        </div>

        <div className="space-y-3">
          {orders.map((order) => (
            <div
              key={order.id}
              className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-3"
            >
              <Link href={`/orders/${order.id}`} className="flex items-center gap-3 group">
                <img
                  src={order.image}
                  alt={order.restaurantName}
                  className="w-14 h-14 rounded-2xl object-cover flex-shrink-0"
                />
                <div className="flex-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-extrabold text-[#FAF8F5] truncate group-hover:text-[#FF4D3D] transition-colors">
                      {order.restaurantName}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-black flex-shrink-0">
                      Saved ₹{order.savedVsLegacy}
                    </span>
                  </div>
                  <div className="font-mono text-[10px] text-white/50 mt-0.5">
                    #{order.id} • {order.placedAt}
                  </div>
                  <div className="text-xs text-white/80 truncate mt-1">
                    {order.itemsSummary}
                  </div>
                </div>
              </Link>

              <div className="pt-2.5 border-t border-white/[0.06] flex items-center justify-between gap-2">
                <Link
                  href={`/orders/${order.id}`}
                  className="inline-flex items-center gap-1 font-mono text-[11px] font-bold text-white/75 hover:text-white"
                >
                  <Clock size={11} className="text-[#FF4D3D]" />
                  <span>₹{order.total} • Receipt</span>
                  <ChevronRight size={12} />
                </Link>

                <button
                  type="button"
                  onClick={() => handleReorder(order.id)}
                  className="px-3.5 py-1.5 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-mono text-[10px] font-black inline-flex items-center gap-1 active:scale-95 transition-transform"
                >
                  <RotateCcw size={10} />
                  <span>REORDER</span>
                </button>
              </div>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};
