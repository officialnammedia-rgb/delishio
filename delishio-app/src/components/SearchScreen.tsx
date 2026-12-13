'use client';

import React, { useMemo } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Flame, Minus, Plus, Search, Sparkles, Star, Zap, Moon, Leaf } from 'lucide-react';
import { MARKETPLACE_MENU, RESTAURANTS, DishItem } from '@/data/marketplaceData';
import { useDelishio } from '@/context/DelishioContext';

const TRENDING_TERMS = ['Smash Burger', 'Dum Biryani', 'Tacos', 'Brownie', 'Truffle Fries', 'Paneer'];

const MOOD_COLLECTIONS = [
  {
    id: 'under-199',
    title: 'Under ₹199',
    sub: 'Meals & sliders',
    query: 'Burger',
    image: '/images/bombay-burger.jpg',
    icon: Sparkles,
    badge: 'BUDGET',
  },
  {
    id: 'rocket-15',
    title: '15-Min Drop',
    sub: 'Express kitchens',
    query: 'Tacos',
    image: '/images/tandoori-bowl.jpg',
    icon: Zap,
    badge: 'FAST',
  },
  {
    id: 'late-night',
    title: 'Late Night',
    sub: 'No 2 AM surge',
    query: 'Fries',
    image: '/images/late-night-bites.jpg',
    icon: Moon,
    badge: 'TILL 3 AM',
  },
  {
    id: 'pure-veg',
    title: 'Pure Veg Picks',
    sub: 'Melts, biryani & sweets',
    query: 'Brownie',
    image: '/images/cocoa-dessert.jpg',
    icon: Leaf,
    badge: '100% VEG',
  },
];

export const SearchScreen: React.FC = () => {
  const {
    searchQuery,
    setSearchQuery,
    vegOnly,
    toggleVegOnly,
    cart,
    addOrUpdateCart,
    updateCartItemQty,
    openDishDrawer,
  } = useDelishio();

  const matchingKitchens = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESTAURANTS.filter((rest) => {
      if (vegOnly) {
        const hasVeg = MARKETPLACE_MENU.some((d) => d.restaurantId === rest.id && d.isVeg);
        if (!hasVeg) return false;
      }
      if (!q) return true;
      return (
        rest.name.toLowerCase().includes(q) ||
        rest.cuisine.toLowerCase().includes(q) ||
        MARKETPLACE_MENU.some(
          (d) =>
            d.restaurantId === rest.id &&
            (!vegOnly || d.isVeg) &&
            (d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))
        )
      );
    });
  }, [searchQuery, vegOnly]);

  const matchingDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MARKETPLACE_MENU.filter((dish) => {
      if (vegOnly && !dish.isVeg) return false;
      if (!q) return dish.bestseller;
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.restaurant.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q)
      );
    });
  }, [searchQuery, vegOnly]);

  const handleQuickAdd = (e: React.MouseEvent, dish: DishItem) => {
    e.stopPropagation();
    addOrUpdateCart(dish, 1, []);
  };

  return (
    <div className="pt-3 space-y-5 pb-12">
      {/* 1. TRENDING CRAVINGS */}
      <section className="space-y-2">
        <div className="flex items-center justify-between">
          <div className="inline-flex items-center gap-1.5 font-mono text-[11px] font-bold uppercase tracking-wider text-white/60">
            <Flame size={12} className="text-[#FF4D3D]" />
            <span>Trending Now</span>
          </div>
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="font-mono text-[11px] font-bold text-[#FF4D3D]"
            >
              Clear Search
            </button>
          )}
        </div>

        <div className="flex flex-wrap gap-2">
          {TRENDING_TERMS.map((term) => {
            const active = searchQuery.toLowerCase() === term.toLowerCase();
            return (
              <button
                key={term}
                type="button"
                onClick={() => setSearchQuery(active ? '' : term)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-bold border transition-all ${
                  active
                    ? 'bg-[#FF4D3D] border-[#FF4D3D] text-white shadow-coral-glow'
                    : 'bg-[#2F1342] border-white/[0.08] text-white/80 hover:border-white/25'
                }`}
              >
                {term}
              </button>
            );
          })}
        </div>
      </section>

      {/* 2. EXPLORE BY MOOD (Shown when search input is empty) */}
      {!searchQuery.trim() && (
        <section className="space-y-2.5">
          <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
            Explore by Craving
          </h3>
          <div className="grid grid-cols-2 gap-3">
            {MOOD_COLLECTIONS.map((mood) => {
              const Icon = mood.icon;
              return (
                <button
                  key={mood.id}
                  type="button"
                  onClick={() => {
                    if (mood.id === 'pure-veg' && !vegOnly) toggleVegOnly();
                    setSearchQuery(mood.query);
                  }}
                  className="relative h-28 rounded-[22px] bg-[#2F1342] border border-white/[0.08] overflow-hidden text-left p-3 flex flex-col justify-between group active:scale-[0.98] transition-transform"
                >
                  <img
                    src={mood.image}
                    alt={mood.title}
                    className="absolute inset-0 w-full h-full object-cover opacity-55 group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#180624] via-[#180624]/55 to-transparent" />

                  <div className="relative z-10 flex items-center justify-between">
                    <span className="w-7 h-7 rounded-xl bg-[#230C33]/85 text-[#FF4D3D] flex items-center justify-center border border-white/10">
                      <Icon size={13} />
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[8px] font-black">
                      {mood.badge}
                    </span>
                  </div>

                  <div className="relative z-10">
                    <div className="text-sm font-extrabold text-[#FAF8F5] leading-tight">
                      {mood.title}
                    </div>
                    <div className="text-[10px] text-white/65">{mood.sub}</div>
                  </div>
                </button>
              );
            })}
          </div>
        </section>
      )}

      {/* 3. MATCHING KITCHENS STRIP */}
      {matchingKitchens.length > 0 && (
        <section className="space-y-2.5">
          <div className="flex items-center justify-between">
            <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
              Kitchens ({matchingKitchens.length})
            </h3>
            <span className="font-mono text-[10px] text-[#C6FF33]">Tap to open menu</span>
          </div>

          <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
            {matchingKitchens.map((rest) => (
              <Link
                key={rest.id}
                href={`/restaurant/${rest.id}`}
                className="w-40 flex-shrink-0 rounded-[20px] bg-[#2F1342] border border-white/[0.08] p-2.5 flex items-center gap-2.5 hover:border-white/25 transition-colors"
              >
                <img
                  src={rest.heroImage}
                  alt={rest.name}
                  className="w-12 h-12 rounded-xl object-cover flex-shrink-0"
                />
                <div className="min-w-0">
                  <div className="text-xs font-extrabold text-[#FAF8F5] truncate">
                    {rest.name}
                  </div>
                  <div className="font-mono text-[10px] text-[#C6FF33] inline-flex items-center gap-0.5 mt-0.5">
                    {rest.rating} <Star size={9} className="fill-[#C6FF33]" /> • {rest.etaMinutes}m
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* 4. DISH MATCHES WITH LIVE STEPPER */}
      <section className="space-y-2.5">
        <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
          {searchQuery.trim()
            ? `Dishes matching “${searchQuery.trim()}” (${matchingDishes.length})`
            : 'Top Bestseller Dishes'}
        </h3>

        {matchingDishes.length === 0 ? (
          <div className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-7 text-center space-y-2">
            <Search size={20} className="mx-auto text-white/35" />
            <div className="text-xs font-bold text-white/75">
              No dishes found for “{searchQuery}”
            </div>
            <button
              type="button"
              onClick={() => setSearchQuery('')}
              className="px-4 py-1.5 rounded-full bg-[#FF4D3D] text-white text-xs font-bold"
            >
              Show All Dishes
            </button>
          </div>
        ) : (
          <div className="space-y-2.5">
            {matchingDishes.map((dish) => {
              const entry = cart.find((c) => c.dish.id === dish.id);
              const qty = entry?.quantity ?? 0;

              return (
                <motion.div
                  key={dish.id}
                  whileTap={{ scale: 0.99 }}
                  onClick={() => openDishDrawer(dish)}
                  role="button"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === 'Enter' && openDishDrawer(dish)}
                  className="rounded-[20px] bg-[#2F1342] border border-white/[0.08] hover:border-white/20 p-3 flex items-center gap-3 cursor-pointer transition-colors"
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          dish.isVeg ? 'bg-[#C6FF33]' : 'bg-[#FF4D3D]'
                        }`}
                      />
                      <span className="text-xs font-extrabold text-[#FAF8F5] truncate">
                        {dish.name}
                      </span>
                    </div>
                    <div className="text-[11px] text-white/55 truncate mt-0.5">
                      {dish.restaurant} • {dish.prepTime}
                    </div>
                    <div className="mt-1.5 flex items-baseline gap-1.5 font-mono tabular-price">
                      <span className="text-xs font-black text-[#FAF8F5]">₹{dish.price}</span>
                      <span className="text-[10px] text-white/35 line-through">
                        ₹{dish.price + dish.legacyExtra}
                      </span>
                    </div>
                  </div>

                  {qty > 0 ? (
                    <div
                      onClick={(e) => e.stopPropagation()}
                      className="inline-flex items-center gap-1.5 px-1.5 py-1 rounded-full bg-[#230C33] border border-[#FF4D3D]/60 flex-shrink-0"
                    >
                      <button
                        type="button"
                        onClick={() => updateCartItemQty(dish.id, -1)}
                        aria-label={`Remove ${dish.name}`}
                        className="w-6 h-6 rounded-full bg-white/10 text-white flex items-center justify-center"
                      >
                        <Minus size={11} />
                      </button>
                      <span className="font-mono text-xs font-black w-4 text-center">{qty}</span>
                      <button
                        type="button"
                        onClick={() => updateCartItemQty(dish.id, 1)}
                        aria-label={`Add more ${dish.name}`}
                        className="w-6 h-6 rounded-full bg-[#FF4D3D] text-white flex items-center justify-center"
                      >
                        <Plus size={11} />
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={(e) => handleQuickAdd(e, dish)}
                      className="px-3.5 py-1.5 rounded-full bg-[#FF4D3D] text-white font-mono text-[10px] font-extrabold flex-shrink-0 active:scale-90 transition-transform"
                    >
                      + ADD
                    </button>
                  )}
                </motion.div>
              );
            })}
          </div>
        )}
      </section>
    </div>
  );
};
