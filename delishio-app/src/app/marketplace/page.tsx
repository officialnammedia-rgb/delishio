'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ChevronDown,
  Search,
  Flame,
  Zap,
  Moon,
  Tag,
  Plus,
  ShoppingBag,
  Home,
  ReceiptText,
  User,
  Store,
  ShieldCheck,
  Sparkles,
  Check,
  ArrowUpRight,
  type LucideIcon,
} from 'lucide-react';
import {
  CATEGORY_TILES,
  DELHI_LOCATIONS,
  HERO_FEATURED_DISH,
  MARKETPLACE_MENU,
  STACKED_PARTNERS,
  DishItem,
} from '@/data/marketplaceData';
import { useDelishio, ActiveTab } from '@/context/DelishioContext';
import { DelishioWordmark } from '@/components/DelishioWordmark';

const CATEGORY_ICONS: Record<DishItem['category'], LucideIcon> = {
  'Trending Now': Flame,
  'Quick Bites': Zap,
  'Late Night Cravings': Moon,
  'Exclusive Deals': Tag,
};

export default function MarketplaceScreen() {
  const {
    location,
    setLocation,
    activeTab,
    setActiveTab,
    activeCategory,
    setActiveCategory,
    searchQuery,
    setSearchQuery,
    openDishDrawer,
    openPartnerModal,
    cart,
    addOrUpdateCart,
    cartTotal,
    cartCount,
    cartSavings,
    orders,
  } = useDelishio();

  const [locationMenuOpen, setLocationMenuOpen] = useState(false);

  const filteredDishes = MARKETPLACE_MENU.filter((dish) => {
    const matchesCategory = activeCategory === 'All' || dish.category === activeCategory;
    const q = searchQuery.trim().toLowerCase();
    const matchesSearch =
      !q ||
      dish.name.toLowerCase().includes(q) ||
      dish.restaurant.toLowerCase().includes(q) ||
      dish.category.toLowerCase().includes(q);
    return matchesCategory && matchesSearch;
  });

  const handleCheckoutTap = () => {
    if (cart.length > 0) {
      openDishDrawer(cart[0].dish);
    } else {
      openDishDrawer(HERO_FEATURED_DISH);
    }
  };

  const quickAddDish = (e: React.MouseEvent, dish: DishItem) => {
    e.stopPropagation();
    const existing = cart.find((item) => item.dish.id === dish.id);
    addOrUpdateCart(
      dish,
      existing ? existing.quantity + 1 : 1,
      existing ? existing.selectedAddonIds : []
    );
  };

  const totalOrdersSavings = orders.reduce((sum, ord) => sum + ord.savedVsLegacy, 0);

  return (
    <div className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] pb-36">
      <div className="w-full max-w-md md:max-w-xl mx-auto px-4 pt-4">
        {/* 1. TOP HEADER & SEARCH */}
        <header className="sticky top-0 z-30 -mx-4 px-4 pt-1 pb-3 bg-[#230C33]/92 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="flex items-center justify-between gap-2 mb-3">
            {/* Wordmark Link back to Screen 1 Welcome */}
            <Link
              href="/"
              aria-label="Back to Welcome Screen"
              className="inline-flex items-center active:scale-95 transition-transform"
            >
              <DelishioWordmark variant="light" className="h-6 sm:h-7 w-auto" />
            </Link>

            {/* Right Controls: Location Selector + B2B Switch */}
            <div className="flex items-center gap-1.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLocationMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#2F1342] border border-white/[0.08] text-[11px] font-semibold text-[#FAF8F5] hover:border-white/25 transition-colors max-w-[165px]"
                >
                  <MapPin size={12} className="text-[#FF4D3D] flex-shrink-0" />
                  <span className="truncate">{location}</span>
                  <ChevronDown size={12} className="text-white/60 flex-shrink-0" />
                </button>

                {locationMenuOpen && (
                  <div className="absolute right-0 mt-2 w-60 rounded-2xl bg-[#2F1342] border border-white/15 p-1.5 shadow-2xl z-40">
                    {DELHI_LOCATIONS.map((loc) => {
                      const active = location === loc.id;
                      return (
                        <button
                          key={loc.id}
                          type="button"
                          onClick={() => {
                            setLocation(loc.id);
                            setLocationMenuOpen(false);
                          }}
                          className={`w-full px-3 py-2 rounded-xl text-left flex items-center justify-between text-xs transition-colors ${
                            active
                              ? 'bg-[#230C33] text-[#FAF8F5]'
                              : 'text-white/75 hover:bg-white/5'
                          }`}
                        >
                          <div>
                            <div className="font-bold">{loc.id}</div>
                            <div className="text-[10px] font-mono text-white/50">{loc.eta}</div>
                          </div>
                          {active && <Check size={13} className="text-[#C6FF33]" />}
                        </button>
                      );
                    })}
                  </div>
                )}
              </div>

              <button
                type="button"
                onClick={openPartnerModal}
                className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#2F1342] border border-white/[0.08] hover:border-[#FF4D3D] text-[10px] font-mono font-bold text-[#FAF8F5] transition-colors whitespace-nowrap"
                title="For Restaurants — 10-12% flat fee"
              >
                <Store size={11} className="text-[#FF4D3D]" />
                <span className="hidden min-[400px]:inline">Partners</span>
                <span className="text-[#C6FF33]">10–12%</span>
              </button>
            </div>
          </div>

          {/* Dark Translucent Pill Search Bar */}
          <div className="relative">
            <Search
              size={15}
              className="absolute left-4 top-1/2 -translate-y-1/2 text-white/50 pointer-events-none"
            />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (activeTab !== 'home' && activeTab !== 'search') {
                  setActiveTab('home');
                }
              }}
              placeholder="Search dishes at exact menu prices..."
              className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-xs sm:text-sm text-[#FAF8F5] placeholder:text-white/45 focus:outline-none focus:border-[#FF4D3D] transition-colors"
            />
          </div>
        </header>

        {/* ACTIVE TAB CONTENT */}
        <AnimatePresence mode="wait">
          {(activeTab === 'home' || activeTab === 'search') && (
            <motion.main
              key="discovery"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.2 }}
              className="pt-4 space-y-3.5"
            >
              {activeTab === 'home' && !searchQuery.trim() && (
                <>
                  {/* 2. ASYMMETRIC BENTO HERO GRID */}
                  <section aria-label="Featured kitchens bento grid" className="grid grid-cols-12 gap-3">
                    {/* Left 2x2 Hero Card: Smash & Co. ₹189 */}
                    <motion.div
                      whileTap={{ scale: 0.98 }}
                      onClick={() => openDishDrawer(HERO_FEATURED_DISH)}
                      role="button"
                      tabIndex={0}
                      onKeyDown={(e) => e.key === 'Enter' && openDishDrawer(HERO_FEATURED_DISH)}
                      className="col-span-7 relative min-h-[268px] sm:min-h-[296px] rounded-[22px] bg-[#2F1342] border border-white/[0.08] overflow-hidden cursor-pointer group flex flex-col justify-between"
                    >
                      <img
                        src={HERO_FEATURED_DISH.image}
                        alt={HERO_FEATURED_DISH.name}
                        className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-[#190726] via-[#190726]/35 to-transparent" />

                      {/* Top Badges */}
                      <div className="relative z-10 p-3 flex items-start justify-between gap-1.5">
                        <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-extrabold shadow-lime-glow">
                          REAL MENU PRICE
                        </span>
                        <span className="px-2 py-0.5 rounded-full bg-[#230C33]/85 backdrop-blur-md border border-white/10 font-mono text-[10px] font-bold text-[#FAF8F5]">
                          {HERO_FEATURED_DISH.rating} ★
                        </span>
                      </div>

                      {/* Bottom Info & Tabular ₹189 */}
                      <div className="relative z-10 p-3.5">
                        <div className="text-[10px] font-mono uppercase tracking-wider text-[#FF4D3D] font-bold">
                          18 mins • Direct
                        </div>
                        <h2 className="text-lg sm:text-xl font-extrabold tracking-tight text-[#FAF8F5] leading-tight">
                          {HERO_FEATURED_DISH.restaurant}
                        </h2>
                        <p className="text-[11px] text-white/75 line-clamp-1 mt-0.5">
                          {HERO_FEATURED_DISH.name}
                        </p>

                        <div className="mt-2.5 flex items-center justify-between gap-2">
                          <span className="font-mono text-lg font-black text-[#FAF8F5] tabular-price">
                            ₹{HERO_FEATURED_DISH.price}
                          </span>
                          <button
                            type="button"
                            onClick={(e) => quickAddDish(e, HERO_FEATURED_DISH)}
                            aria-label="Quick add Smash & Co."
                            className="w-8 h-8 rounded-full bg-[#FF4D3D] text-white flex items-center justify-center shadow-coral-glow active:scale-90 transition-transform"
                          >
                            <Plus size={15} strokeWidth={2.75} />
                          </button>
                        </div>
                      </div>
                    </motion.div>

                    {/* Right Stacked Mini-Cards: Buns & Bakes + Bombay Burger Co. */}
                    <div className="col-span-5 flex flex-col gap-3">
                      {STACKED_PARTNERS.map((dish) => (
                        <motion.div
                          key={dish.id}
                          whileTap={{ scale: 0.97 }}
                          onClick={() => openDishDrawer(dish)}
                          role="button"
                          tabIndex={0}
                          onKeyDown={(e) => e.key === 'Enter' && openDishDrawer(dish)}
                          className="flex-1 rounded-[22px] bg-[#2F1342] border border-white/[0.08] overflow-hidden cursor-pointer relative group flex flex-col justify-between min-h-[128px]"
                        >
                          <img
                            src={dish.image}
                            alt={dish.restaurant}
                            className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#190726] via-[#190726]/45 to-transparent" />

                          <div className="relative z-10 p-2.5 flex justify-end">
                            <span className="px-1.5 py-0.5 rounded-full bg-[#230C33]/85 font-mono text-[9px] font-bold text-[#C6FF33]">
                              {dish.rating} ★
                            </span>
                          </div>

                          <div className="relative z-10 p-2.5">
                            <div className="text-xs sm:text-sm font-extrabold tracking-tight text-[#FAF8F5] leading-tight truncate">
                              {dish.restaurant}
                            </div>
                            <div className="flex items-center justify-between mt-1">
                              <span className="font-mono text-xs font-extrabold text-[#FAF8F5] tabular-price">
                                ₹{dish.price}
                              </span>
                              <button
                                type="button"
                                onClick={(e) => quickAddDish(e, dish)}
                                aria-label={`Quick add ${dish.restaurant}`}
                                className="w-6 h-6 rounded-full bg-[#FF4D3D] text-white flex items-center justify-center active:scale-90 transition-transform"
                              >
                                <Plus size={12} strokeWidth={2.75} />
                              </button>
                            </div>
                          </div>
                        </motion.div>
                      ))}
                    </div>
                  </section>

                  {/* Full-Width Electric Lime Trust Banner Card */}
                  <section
                    aria-label="Zero platform fee guarantee"
                    className="rounded-[22px] bg-[#C6FF33] text-[#230C33] px-4 py-3.5 shadow-lime-glow flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-mono text-xs sm:text-[13px] font-black tracking-tight uppercase">
                        ₹0 PLATFORM FEE • EXACT MENU PRICE
                      </div>
                      <div className="text-[11px] sm:text-xs font-bold text-[#230C33]/80 mt-0.5">
                        No hidden costs. Real transparency.
                      </div>
                    </div>
                    <div className="w-9 h-9 rounded-full bg-[#230C33] text-[#C6FF33] flex items-center justify-center flex-shrink-0">
                      <ShieldCheck size={17} />
                    </div>
                  </section>

                  {/* 2x2 Category Bento Tiles */}
                  <section aria-label="Food categories" className="grid grid-cols-2 gap-3">
                    {CATEGORY_TILES.map((tile) => {
                      const Icon = CATEGORY_ICONS[tile.id];
                      const active = activeCategory === tile.id;
                      return (
                        <motion.button
                          key={tile.id}
                          whileTap={{ scale: 0.97 }}
                          type="button"
                          onClick={() =>
                            setActiveCategory(active ? 'All' : tile.id)
                          }
                          className={`relative rounded-[22px] p-3.5 text-left overflow-hidden border transition-all min-h-[104px] flex flex-col justify-between ${
                            active
                              ? 'bg-[#3A1752] border-[#FF4D3D] shadow-[0_0_18px_rgba(255,77,61,0.28)]'
                              : 'bg-[#2F1342] border-white/[0.08] hover:border-white/20'
                          }`}
                        >
                          <img
                            src={tile.image}
                            alt=""
                            aria-hidden="true"
                            className="absolute -right-4 -bottom-4 w-20 h-20 rounded-full object-cover opacity-55 border border-white/10 pointer-events-none"
                          />
                          <div className="relative z-10 flex items-center justify-between">
                            <span className="w-7 h-7 rounded-xl bg-[#230C33] text-[#FF4D3D] flex items-center justify-center">
                              <Icon size={14} />
                            </span>
                            <span className="px-2 py-0.5 rounded-full bg-[#230C33]/90 font-mono text-[9px] font-bold text-[#C6FF33]">
                              {tile.badge}
                            </span>
                          </div>
                          <div className="relative z-10 pr-12 mt-2">
                            <div className="text-xs sm:text-sm font-extrabold tracking-tight text-[#FAF8F5] leading-tight">
                              {tile.label}
                            </div>
                            <div className="text-[10px] text-white/60 mt-0.5">{tile.sub}</div>
                          </div>
                        </motion.button>
                      );
                    })}
                  </section>
                </>
              )}

              {/* Search Tab Popular Cravings */}
              {activeTab === 'search' && (
                <div className="flex flex-wrap gap-1.5">
                  {['Smash', 'Brioche', 'Biryani', 'Fries', 'Tacos'].map((term) => (
                    <button
                      key={term}
                      type="button"
                      onClick={() => setSearchQuery(term)}
                      className="px-3 py-1.5 rounded-full bg-[#2F1342] border border-white/[0.08] text-xs font-semibold text-white/85 hover:border-[#FF4D3D]"
                    >
                      {term}
                    </button>
                  ))}
                  {searchQuery && (
                    <button
                      type="button"
                      onClick={() => setSearchQuery('')}
                      className="px-3 py-1.5 rounded-full bg-[#FF4D3D]/20 text-[#FF4D3D] text-xs font-bold"
                    >
                      Clear
                    </button>
                  )}
                </div>
              )}

              {/* Dish Feed List */}
              <section aria-label="Menu picks" className="pt-1 space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
                    {activeCategory === 'All' ? 'Fresh Direct Menus' : activeCategory}
                  </h3>
                  {activeCategory !== 'All' && (
                    <button
                      type="button"
                      onClick={() => setActiveCategory('All')}
                      className="text-[11px] font-mono font-bold text-[#FF4D3D]"
                    >
                      Show All
                    </button>
                  )}
                </div>

                {filteredDishes.length === 0 ? (
                  <div className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-6 text-center text-xs text-white/65">
                    No dishes match “{searchQuery}”. Try Smash Burger, Brioche, or Biryani.
                  </div>
                ) : (
                  <div className="space-y-2.5">
                    {filteredDishes.map((dish) => (
                      <motion.div
                        key={dish.id}
                        whileTap={{ scale: 0.985 }}
                        onClick={() => openDishDrawer(dish)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && openDishDrawer(dish)}
                        className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] hover:border-white/20 p-3 flex items-center gap-3.5 cursor-pointer transition-colors"
                      >
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-20 h-20 rounded-2xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-1.5 mb-0.5">
                            <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-extrabold">
                              Save ₹{dish.legacyExtra}
                            </span>
                            <span className="font-mono text-[10px] text-white/60">
                              {dish.rating} ★ • {dish.prepTime}
                            </span>
                          </div>
                          <div className="text-sm font-extrabold text-[#FAF8F5] truncate">
                            {dish.name}
                          </div>
                          <div className="text-xs text-white/65 truncate">{dish.restaurant}</div>
                          <div className="mt-1.5 flex items-center justify-between">
                            <div className="font-mono text-sm font-black text-[#FAF8F5] tabular-price">
                              ₹{dish.price}
                              <span className="text-[10px] text-white/40 line-through ml-2">
                                ₹{dish.price + dish.legacyExtra}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => quickAddDish(e, dish)}
                              aria-label={`Add ${dish.name}`}
                              className="px-3 py-1 rounded-full bg-[#FF4D3D] text-white font-mono text-[11px] font-extrabold active:scale-90 transition-transform"
                            >
                              + ADD
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </section>
            </motion.main>
          )}

          {activeTab === 'orders' && (
            <motion.main
              key="orders"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="pt-4 space-y-3"
            >
              <div className="rounded-[22px] bg-[#C6FF33] text-[#230C33] p-4 shadow-lime-glow flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono font-extrabold uppercase">
                    Total App Fees Saved
                  </div>
                  <div className="font-mono text-2xl font-black tabular-price">
                    ₹{totalOrdersSavings}
                  </div>
                </div>
                <Sparkles size={22} />
              </div>

              {orders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-2"
                >
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-xs font-extrabold text-[#FF4D3D]">
                      ORDER #{order.id}
                    </span>
                    <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-extrabold">
                      Saved ₹{order.savedVsLegacy}
                    </span>
                  </div>
                  <div className="text-sm font-bold text-[#FAF8F5]">{order.itemsSummary}</div>
                  <div className="flex items-center justify-between text-xs text-white/65 font-mono pt-1 border-t border-white/[0.06]">
                    <span>{order.eta}</span>
                    <span className="font-bold text-[#FAF8F5] tabular-price">₹{order.total}</span>
                  </div>
                </div>
              ))}
            </motion.main>
          )}

          {activeTab === 'profile' && (
            <motion.main
              key="profile"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              className="pt-4 space-y-3"
            >
              <div className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-5 flex items-center gap-4">
                <img
                  src="/images/delishio-icon-plum-lime.png"
                  alt="delishio pass"
                  className="w-14 h-14 rounded-2xl"
                />
                <div>
                  <div className="text-[10px] font-mono uppercase text-[#C6FF33] font-bold">
                    Founding Diner • ₹0 Fee Club
                  </div>
                  <h2 className="text-lg font-extrabold tracking-tight">{location}</h2>
                  <div className="text-xs font-mono text-white/65 mt-0.5">
                    Lifetime Saved: ₹{totalOrdersSavings}
                  </div>
                </div>
              </div>

              {/* Minimalist B2B Card inside Profile */}
              <div className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-5 space-y-3">
                <div className="flex items-center justify-between">
                  <span className="px-2.5 py-1 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black shadow-lime-glow">
                    FOR RESTAURANTS
                  </span>
                  <span className="font-mono text-xs font-bold text-[#C6FF33]">KEEP ~90%</span>
                </div>
                <h3 className="text-lg font-extrabold tracking-tight">
                  Flat 10–12% partner rate.
                </h3>
                <button
                  type="button"
                  onClick={openPartnerModal}
                  className="w-full py-3 rounded-full bg-[#FF4D3D] text-white font-extrabold text-xs uppercase tracking-wider flex items-center justify-center gap-1.5 shadow-coral-glow active:scale-95 transition-transform"
                >
                  <span>Check Savings &amp; Join</span>
                  <ArrowUpRight size={14} />
                </button>
              </div>
            </motion.main>
          )}
        </AnimatePresence>
      </div>

      {/* 4. STICKY FLOATING CHECKOUT PILL & 4-TAB BOTTOM NAV */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pointer-events-none">
        <div className="max-w-md mx-auto space-y-2.5 pointer-events-auto">
          {/* Floating Electric Coral Checkout Pill */}
          {cartCount > 0 && (
            <motion.button
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={handleCheckoutTap}
              className="w-full py-3.5 px-5 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-extrabold text-sm tracking-tight flex items-center justify-between shadow-coral-glow transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <span className="relative">
                  <ShoppingBag size={18} />
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#230C33] text-[#C6FF33] font-mono text-[9px] font-black flex items-center justify-center">
                    {cartCount}
                  </span>
                </span>
                <span className="font-mono tabular-price">Order Now • ₹{cartTotal}</span>
              </span>

              <span className="px-2.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black tabular-price">
                Save ₹{cartSavings}
              </span>
            </motion.button>
          )}

          {/* Sleek 4-Tab Bottom Navigation Bar */}
          <nav
            aria-label="Bottom Navigation"
            className="rounded-full bg-[#2F1342]/92 backdrop-blur-xl border border-white/10 px-3 py-2 grid grid-cols-4 gap-1 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
          >
            {(
              [
                { id: 'home', label: 'Home', icon: Home },
                { id: 'search', label: 'Search', icon: Search },
                { id: 'orders', label: 'Orders', icon: ReceiptText },
                { id: 'profile', label: 'Profile', icon: User },
              ] as { id: ActiveTab; label: string; icon: LucideIcon }[]
            ).map((tab) => {
              const Icon = tab.icon;
              const active = activeTab === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-1.5 rounded-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-bold transition-all ${
                    active ? 'text-[#FF4D3D]' : 'text-white/55 hover:text-white/85'
                  }`}
                >
                  <Icon size={17} />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </div>
  );
}
