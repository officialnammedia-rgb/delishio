'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { useParams, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  ChevronRight,
  Clock,
  Minus,
  Plus,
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
    () => RESTAURANTS.find((r) => r.id === restaurantId) ?? null,
    [restaurantId]
  );

  const dishes = useMemo(() => {
    if (!restaurant) return [];
    const list = MARKETPLACE_MENU.filter((d) => d.restaurantId === restaurant.id);
    if (menuFilter === 'All') return list;
    if (menuFilter === 'Veg Only') return list.filter((d) => d.isVeg);
    return list.filter((d) => d.menuGroup === menuFilter);
  }, [restaurant, menuFilter]);

  if (!restaurant) {
    return (
      <main className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] flex flex-col items-center justify-center px-6 text-center">
        <div className="max-w-sm w-full rounded-[26px] bg-[#2F1342] border border-white/10 p-6 space-y-4">
          <h1 className="text-xl font-extrabold">Kitchen Not Found</h1>
          <p className="text-xs text-white/65">
            That kitchen isn&apos;t listed right now. Explore all open Delhi kitchens below.
          </p>
          <Link
            href="/marketplace"
            className="inline-flex w-full justify-center py-3.5 rounded-full bg-[#FF4D3D] text-white font-extrabold text-sm shadow-coral-glow"
          >
            Browse Open Kitchens
          </Link>
        </div>
      </main>
    );
  }

  const getCartEntry = (dishId: string) => cart.find((c) => c.dish.id === dishId);

  const handleQuickAdd = (e: React.MouseEvent, dish: DishItem) => {
    e.stopPropagation();
    addOrUpdateCart(dish, 1, []);
  };

  return (
    <div className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] pb-32">
      {/* Minimalist Restaurant Cover */}
      <div className="relative h-52 sm:h-60 w-full overflow-hidden rounded-b-[28px]">
        <img
          src={restaurant.heroImage}
          alt={restaurant.name}
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#190726] via-[#190726]/40 to-black/35" />

        {/* Top Back Button + Rating */}
        <div className="absolute top-4 left-0 right-0 px-4 max-w-md md:max-w-xl mx-auto flex items-center justify-between">
          <button
            type="button"
            onClick={() => router.push('/marketplace')}
            aria-label="Back to kitchens"
            className="w-10 h-10 rounded-full bg-[#230C33]/85 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#FAF8F5] hover:border-[#FF4D3D] transition-colors active:scale-95"
          >
            <ArrowLeft size={18} />
          </button>

          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-[#230C33]/85 backdrop-blur-md border border-white/15 font-mono text-xs font-extrabold text-[#C6FF33]">
            {restaurant.rating} <Star size={11} className="fill-[#C6FF33]" />
          </span>
        </div>

        {/* Clean Title + Single Line Meta */}
        <div className="absolute bottom-4 left-0 right-0 px-5 max-w-md md:max-w-xl mx-auto">
          <span className="inline-block px-2.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-black mb-1.5">
            ₹0 PLATFORM FEE • DINE-IN MENU PRICE
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold tracking-tight text-[#FAF8F5] leading-tight">
            {restaurant.name}
          </h1>
          <div className="flex items-center gap-2 text-xs text-white/75 mt-1 font-mono">
            <span>{restaurant.area}</span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock size={11} className="text-[#FF4D3D]" /> {restaurant.eta}
            </span>
          </div>
        </div>
      </div>

      {/* Main Content Container */}
      <main className="w-full max-w-md md:max-w-xl mx-auto px-4 pt-4 space-y-4">
        {/* Menu Filter Chips */}
        <div className="flex items-center gap-2 overflow-x-auto no-scrollbar">
          {(['All', 'Signatures', 'Combos & Sides', 'Veg Only'] as MenuFilter[]).map((tab) => {
            const active = menuFilter === tab;
            return (
              <button
                key={tab}
                type="button"
                onClick={() => setMenuFilter(tab)}
                className={`px-4 py-2 rounded-full text-xs font-bold whitespace-nowrap border transition-all ${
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

        {/* Minimalist Menu Items */}
        <section className="space-y-3">
          {dishes.length === 0 ? (
            <div className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-6 text-center text-xs text-white/60">
              No items match “{menuFilter}”.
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
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-20 h-20 rounded-2xl object-cover flex-shrink-0"
                  />

                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span
                        className={`w-2 h-2 rounded-full flex-shrink-0 ${
                          dish.isVeg ? 'bg-[#C6FF33]' : 'bg-[#FF4D3D]'
                        }`}
                      />
                      <h3 className="text-sm font-extrabold text-[#FAF8F5] truncate">
                        {dish.name}
                      </h3>
                    </div>

                    <p className="text-[11px] text-white/60 line-clamp-1 mt-0.5">
                      {dish.description}
                    </p>

                    <div className="mt-2.5 flex items-center justify-between gap-2">
                      <div className="font-mono tabular-price flex items-baseline gap-1.5">
                        <span className="text-sm font-black text-[#FAF8F5]">₹{dish.price}</span>
                        <span className="text-[10px] text-white/35 line-through">
                          ₹{dish.price + dish.legacyExtra}
                        </span>
                      </div>

                      {qty > 0 ? (
                        <div
                          onClick={(e) => e.stopPropagation()}
                          className="inline-flex items-center gap-2 px-1.5 py-1 rounded-full bg-[#230C33] border border-[#FF4D3D]/60"
                        >
                          <button
                            type="button"
                            onClick={() => updateCartItemQty(dish.id, -1)}
                            aria-label={`Remove one ${dish.name}`}
                            className="w-6 h-6 rounded-full bg-white/10 text-white flex items-center justify-center active:scale-90"
                          >
                            <Minus size={11} />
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
                            <Plus size={11} />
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
        <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-[#230C33] via-[#230C33]/90 to-transparent">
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

              <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black tabular-price">
                <Sparkles size={10} /> Save ₹{totalSaved} <ChevronRight size={11} />
              </span>
            </Link>
          </div>
        </div>
      )}
    </div>
  );
}
