'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Clock,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Star,
} from 'lucide-react';
import { MARKETPLACE_MENU, RESTAURANTS, DishItem } from '@/data/marketplaceData';
import { useDelishio } from '@/context/DelishioContext';

type MenuFilter = 'All' | 'Signatures' | 'Combos & Sides' | 'Veg Only';

export default function RestaurantDetailPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const restaurantId = typeof params?.id === 'string' ? params.id : 'smash-co';

  const {
    cart,
    addOrUpdateCart,
    updateCartItemQty,
    openDishDrawer,
    cartTotal,
    cartCount,
    totalSaved,
  } = useDelishio();

  const [menuFilter, setMenuFilter] = useState<MenuFilter>('All');

  const restaurant = useMemo(
    () => RESTAURANTS.find((r) => r.id === restaurantId) ?? RESTAURANTS[0],
    [restaurantId]
  );

  const dishes = useMemo(() => {
    const list = MARKETPLACE_MENU.filter((d) => d.restaurantId === restaurant.id);
    if (menuFilter === 'All') return list;
    if (menuFilter === 'Veg Only') return list.filter((d) => d.isVeg);
    return list.filter((d) => d.menuGroup === menuFilter);
  }, [restaurant.id, menuFilter]);

  const getCartEntry = (dishId: string) => cart.find((c) => c.dish.id === dishId);

  const handleQuickAdd = (e: React.MouseEvent, dish: DishItem) => {
    e.stopPropagation();
    addOrUpdateCart(dish, 1, []);
  };

  return (
    <div className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] pb-32">
      {/* Restaurant Hero Photo Cover */}
      <div className="relative h-56 sm:h-64 w-full overflow-hidden">
        <img
          src={restaurant.heroImage}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#230C33] via-[#230C33]/45 to-[#12041C]/50" />

        {/* Top Floating Controls */}
        <div className="absolute top-4 left-0 right-0 px-4 max-w-md md:max-w-xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.push('/marketplace')}
            aria-label="Back to marketplace"
            className="w-10 h-10 rounded-full bg-[#230C33]/80 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#FAF8F5] hover:border-[#FF4D3D] transition-colors active:scale-95"
          >
            <ArrowLeft size={18} />
          </button>

          <span className="px-3 py-1 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black shadow-lime-glow">
            {restaurant.maxSavingsBadge}
          </span>
        </div>

        {/* Restaurant Identity Overlay */}
        <div className="absolute bottom-4 left-0 right-0 px-4 max-w-md md:max-w-xl mx-auto">
          <div className="flex items-end justify-between gap-3">
            <div>
              <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#FAF8F5] leading-none">
                {restaurant.name}
              </h1>
              <p className="text-xs text-white/75 mt-1.5">{restaurant.cuisine}</p>
            </div>

            <div className="flex flex-col items-end flex-shrink-0">
              <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2F1342]/95 border border-white/15 font-mono text-xs font-extrabold text-[#C6FF33]">
                {restaurant.rating} <Star size={11} className="fill-[#C6FF33]" />
              </span>
              <span className="text-[10px] font-mono text-white/55 mt-1">
                {restaurant.reviewsCount} ratings
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="w-full max-w-md md:max-w-xl mx-auto px-4 space-y-4">
        {/* Clean Minimal Info & Zero-Fee Promise Strip */}
        <div className="rounded-[20px] bg-[#2F1342] border border-white/[0.08] px-4 py-3 flex items-center justify-between gap-2 text-xs">
          <div className="flex items-center gap-3 font-mono text-[11px] text-white/80">
            <span className="inline-flex items-center gap-1">
              <Clock size={12} className="text-[#FF4D3D]" /> {restaurant.eta}
            </span>
            <span className="text-white/25">•</span>
            <span className="inline-flex items-center gap-1">
              <MapPin size={12} className="text-[#C6FF33]" /> {restaurant.distance}
            </span>
          </div>

          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#C6FF33]">
            <ShieldCheck size={12} /> {restaurant.highlightTag}
          </span>
        </div>

        {/* Menu Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
          {(['All', 'Signatures', 'Combos & Sides', 'Veg Only'] as MenuFilter[]).map((tab) => {
            const active = menuFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setMenuFilter(tab)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
                  active
                    ? 'bg-[#FF4D3D] border-[#FF4D3D] text-white shadow-coral-glow'
                    : 'bg-[#2F1342] border-white/[0.08] text-white/70 hover:text-white'
                }`}
              >
                {tab}
              </button>
            );
          })}
        </div>

        {/* Full Restaurant Dish List */}
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h2 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
              Direct Menu ({dishes.length})
            </h2>
            <span className="font-mono text-[10px] text-white/50 uppercase tracking-wider">
              Tap dish to customize
            </span>
          </div>

          {dishes.length === 0 ? (
            <div className="rounded-[20px] bg-[#2F1342] border border-white/[0.08] p-6 text-center text-xs text-white/60">
              No items match “{menuFilter}” in this kitchen.
            </div>
          ) : (
            dishes.map((dish) => {
              const entry = getCartEntry(dish.id);
              const qty = entry?.quantity ?? 0;

              return (
                <motion.div
                  key={dish.id}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => openDishDrawer(dish)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openDishDrawer(dish)}
                  className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] hover:border-white/20 p-3.5 flex items-center gap-3.5 cursor-pointer transition-colors"
                >
                  <div className="relative w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                    />
                    {dish.bestseller && (
                      <span className="absolute top-1.5 left-1.5 px-1.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[8px] font-black">
                        BESTSELLER
                      </span>
                    )}
                  </div>

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5 mb-0.5">
                      <span
                        className={`w-2.5 h-2.5 rounded-sm border flex items-center justify-center ${
                          dish.isVeg ? 'border-[#C6FF33]' : 'border-[#FF4D3D]'
                        }`}
                      >
                        <span
                          className={`w-1.5 h-1.5 rounded-full ${
                            dish.isVeg ? 'bg-[#C6FF33]' : 'bg-[#FF4D3D]'
                          }`}
                        />
                      </span>
                      <span className="font-mono text-[10px] font-bold text-[#C6FF33]">
                        Save ₹{dish.legacyExtra} vs apps
                      </span>
                    </div>

                    <h3 className="text-sm font-extrabold text-[#FAF8F5] leading-snug line-clamp-1">
                      {dish.name}
                    </h3>
                    <p className="text-[11px] text-white/60 line-clamp-2 mt-0.5 leading-snug">
                      {dish.description}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="font-mono tabular-price">
                        <span className="text-sm font-black text-[#FAF8F5]">₹{dish.price}</span>
                        <span className="text-[10px] text-white/40 line-through ml-1.5">
                          ₹{dish.price + dish.legacyExtra}
                        </span>
                      </div>

                      {qty > 0 ? (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 px-2 py-1 rounded-full bg-[#230C33] border border-[#FF4D3D]/60"
                        >
                          <button
                            type="button"
                            onClick={() => updateCartItemQty(dish.id, -1)}
                            aria-label={`Remove one ${dish.name}`}
                            className="w-6 h-6 rounded-full bg-white/10 text-white flex items-center justify-center active:scale-90"
                          >
                            <Minus size={12} />
                          </button>
                          <span className="font-mono text-xs font-black tabular-price w-4 text-center">
                            {qty}
                          </span>
                          <button
                            type="button"
                            onClick={() => updateCartItemQty(dish.id, 1)}
                            aria-label={`Add one more ${dish.name}`}
                            className="w-6 h-6 rounded-full bg-[#FF4D3D] text-white flex items-center justify-center active:scale-90"
                          >
                            <Plus size={12} />
                          </button>
                        </div>
                      ) : (
                        <button
                          type="button"
                          onClick={(e) => handleQuickAdd(e, dish)}
                          className="px-3.5 py-1.5 rounded-full bg-[#FF4D3D] text-white font-mono text-[11px] font-extrabold active:scale-90 transition-transform"
                        >
                          + ADD
                        </button>
                      )}
                    </div>
                  </div>
                </motion.div>
              );
            })
          )}
        </section>
      </main>

      {/* Sticky Bottom Proceed-to-Checkout Bar */}
      {cartCount > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))]">
          <div className="max-w-md mx-auto">
            <Link
              href="/checkout"
              className="w-full py-3.5 px-5 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-extrabold text-sm tracking-tight flex items-center justify-between shadow-coral-glow transition-all active:scale-98"
            >
              <span className="flex items-center gap-2.5">
                <ShoppingBag size={17} />
                <span className="font-mono tabular-price">
                  {cartCount} {cartCount === 1 ? 'item' : 'items'} • ₹{cartTotal}
                </span>
              </span>

              <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black tabular-price">
                <Sparkles size={10} /> Checkout • Save ₹{totalSaved}
              </span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
