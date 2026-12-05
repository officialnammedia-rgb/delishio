'use client';

import React, { useEffect, useMemo, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ChevronDown,
  ChevronRight,
  Search,
  Plus,
  ShoppingBag,
  Home,
  ReceiptText,
  User,
  Store,
  Sparkles,
  Check,
  ArrowUpRight,
  Clock,
  Star,
  TicketPercent,
  type LucideIcon,
} from 'lucide-react';
import {
  CATEGORY_PILLS,
  DELHI_LOCATIONS,
  FEATURE_HERO_BANNERS,
  MARKETPLACE_MENU,
  RESTAURANTS,
  DishItem,
} from '@/data/marketplaceData';
import { useDelishio, ActiveTab } from '@/context/DelishioContext';
import { DelishioWordmark } from '@/components/DelishioWordmark';

export default function MarketplaceScreen() {
  const router = useRouter();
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
    totalSaved,
    applyCoupon,
    orders,
  } = useDelishio();

  const [locationMenuOpen, setLocationMenuOpen] = useState(false);
  const [bannerIndex, setBannerIndex] = useState(0);
  const [bannerNotice, setBannerNotice] = useState<string | null>(null);

  // Gently cycle the Feature & Offer Hero Carousel every 5s
  useEffect(() => {
    const timer = setInterval(() => {
      setBannerIndex((prev) => (prev + 1) % FEATURE_HERO_BANNERS.length);
    }, 5200);
    return () => clearInterval(timer);
  }, []);

  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return RESTAURANTS.filter((rest) => {
      const matchesCat = activeCategory === 'All' || rest.categories.includes(activeCategory);
      if (!q) return matchesCat;
      const matchesRest =
        rest.name.toLowerCase().includes(q) || rest.cuisine.toLowerCase().includes(q);
      const matchesDish = MARKETPLACE_MENU.some(
        (d) =>
          d.restaurantId === rest.id &&
          (d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))
      );
      return matchesCat && (matchesRest || matchesDish);
    });
  }, [activeCategory, searchQuery]);

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return MARKETPLACE_MENU.filter((dish) => {
      const matchesCategory = activeCategory === 'All' || dish.category === activeCategory;
      const matchesSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.restaurant.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const handleBannerAction = () => {
    const activeSlide = FEATURE_HERO_BANNERS[bannerIndex];
    if (activeSlide.filterCategory) {
      setActiveCategory(activeSlide.filterCategory);
    }
    if (activeSlide.couponCode) {
      const res = applyCoupon(activeSlide.couponCode);
      setBannerNotice(res.message);
      setTimeout(() => setBannerNotice(null), 2600);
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
  const currentBanner = FEATURE_HERO_BANNERS[bannerIndex];

  const featuredPrimary = RESTAURANTS[0]; // Smash & Co.
  const featuredSide = [RESTAURANTS[1], RESTAURANTS[2]]; // Buns & Bakes, Bombay Burger Co.

  return (
    <div className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] pb-40">
      <div className="w-full max-w-md md:max-w-xl mx-auto px-4 pt-3">
        {/* 1. CLEAN MINIMAL TOP HEADER & SEARCH */}
        <header className="sticky top-0 z-30 -mx-4 px-4 pt-1 pb-3 bg-[#230C33]/92 backdrop-blur-xl border-b border-white/[0.06]">
          <div className="flex items-center justify-between gap-2 mb-2.5">
            <Link
              href="/"
              aria-label="Back to Welcome Screen"
              className="inline-flex items-center active:scale-95 transition-transform"
            >
              <DelishioWordmark variant="light" className="h-5 sm:h-6 w-auto" />
            </Link>

            <div className="flex items-center gap-1.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLocationMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-full bg-[#2F1342] border border-white/[0.08] text-[11px] font-semibold text-[#FAF8F5] hover:border-white/25 transition-colors max-w-[152px]"
                >
                  <MapPin size={11} className="text-[#FF4D3D] flex-shrink-0" />
                  <span className="truncate">{location}</span>
                  <ChevronDown size={11} className="text-white/55 flex-shrink-0" />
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
              >
                <Store size={11} className="text-[#FF4D3D]" />
                <span className="text-[#C6FF33]">10–12%</span>
              </button>
            </div>
          </div>

          <div className="relative">
            <Search
              size={15}
              className="absolute left-3.5 top-1/2 -translate-y-1/2 text-white/45 pointer-events-none"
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
              placeholder="Search restaurants or exact-price dishes..."
              className="w-full pl-9 pr-4 py-2.5 rounded-full bg-white/[0.06] border border-white/[0.08] text-xs sm:text-sm text-[#FAF8F5] placeholder:text-white/40 focus:outline-none focus:border-[#FF4D3D] transition-colors"
            />
          </div>
        </header>

        <AnimatePresence mode="wait">
          {(activeTab === 'home' || activeTab === 'search') && (
            <motion.main
              key="discovery"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="pt-3.5 space-y-5"
            >
              {activeTab === 'home' && !searchQuery.trim() && (
                <>
                  {/* 2. FEATURE & OFFER HERO CAROUSEL BANNER */}
                  <section aria-label="Delishio features and offers">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentBanner.id}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.25 }}
                        onClick={handleBannerAction}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && handleBannerAction()}
                        className={`relative rounded-[22px] p-4 cursor-pointer overflow-hidden border transition-all ${
                          currentBanner.theme === 'lime'
                            ? 'bg-[#C6FF33] text-[#230C33] border-transparent shadow-lime-glow'
                            : currentBanner.theme === 'coral'
                              ? 'bg-gradient-to-br from-[#FF4D3D] to-[#C8281D] text-white border-white/10 shadow-coral-glow'
                              : 'bg-gradient-to-br from-[#3B1753] to-[#230C33] text-[#FAF8F5] border-white/15'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-2">
                          <span
                            className={`inline-flex items-center gap-1 font-mono text-[9px] font-black uppercase tracking-wider px-2 py-0.5 rounded-full ${
                              currentBanner.theme === 'lime'
                                ? 'bg-[#230C33] text-[#C6FF33]'
                                : 'bg-black/25 text-[#C6FF33]'
                            }`}
                          >
                            <TicketPercent size={10} />
                            {currentBanner.badgeText}
                          </span>
                          <span className="font-mono text-[9px] font-bold opacity-75 uppercase tracking-wider">
                            {currentBanner.eyebrow}
                          </span>
                        </div>

                        <h2 className="text-lg sm:text-xl font-extrabold tracking-tight leading-tight mt-2.5">
                          {currentBanner.title}
                        </h2>
                        <p
                          className={`text-xs mt-1 leading-snug max-w-[92%] ${
                            currentBanner.theme === 'lime' ? 'text-[#230C33]/80 font-semibold' : 'text-white/80'
                          }`}
                        >
                          {currentBanner.subtitle}
                        </p>

                        <div className="mt-3 flex items-center justify-between">
                          <span
                            className={`inline-flex items-center gap-1 text-[11px] font-extrabold ${
                              currentBanner.theme === 'lime' ? 'text-[#230C33]' : 'text-[#C6FF33]'
                            }`}
                          >
                            {currentBanner.actionLabel} <ArrowUpRight size={13} />
                          </span>

                          {/* Slide Dots */}
                          <div className="flex items-center gap-1.5" onClick={(e) => e.stopPropagation()}>
                            {FEATURE_HERO_BANNERS.map((slide, idx) => (
                              <button
                                key={slide.id}
                                type="button"
                                aria-label={`View feature banner ${idx + 1}`}
                                onClick={() => setBannerIndex(idx)}
                                className={`h-1.5 rounded-full transition-all ${
                                  idx === bannerIndex
                                    ? currentBanner.theme === 'lime'
                                      ? 'w-5 bg-[#230C33]'
                                      : 'w-5 bg-[#C6FF33]'
                                    : currentBanner.theme === 'lime'
                                      ? 'w-1.5 bg-[#230C33]/30'
                                      : 'w-1.5 bg-white/30'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </motion.div>
                    </AnimatePresence>

                    {bannerNotice && (
                      <div className="mt-2 px-3 py-1.5 rounded-full bg-[#2F1342] border border-[#C6FF33]/40 text-[#C6FF33] font-mono text-[11px] font-bold text-center">
                        {bannerNotice}
                      </div>
                    )}
                  </section>

                  {/* 3. HORIZONTAL CATEGORY STRIP (Minimalist & Scannable) */}
                  <section aria-label="Food categories">
                    <div className="flex items-center justify-between mb-2">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-white/55 font-bold">
                        Categories
                      </h3>
                      {activeCategory !== 'All' && (
                        <button
                          type="button"
                          onClick={() => setActiveCategory('All')}
                          className="text-[11px] font-mono font-bold text-[#FF4D3D]"
                        >
                          Reset
                        </button>
                      )}
                    </div>

                    <div className="flex gap-3 overflow-x-auto no-scrollbar pb-1">
                      {CATEGORY_PILLS.map((cat) => {
                        const active = activeCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() =>
                              setActiveCategory(active && cat.id !== 'All' ? 'All' : cat.id)
                            }
                            className="flex flex-col items-center gap-1.5 flex-shrink-0 group"
                          >
                            <div
                              className={`w-14 h-14 rounded-2xl p-0.5 transition-all ${
                                active
                                  ? 'bg-[#FF4D3D] shadow-coral-glow scale-105'
                                  : 'bg-[#2F1342] border border-white/10 group-hover:border-white/30'
                              }`}
                            >
                              <img
                                src={cat.image}
                                alt={cat.label}
                                className="w-full h-full rounded-[14px] object-cover"
                              />
                            </div>
                            <span
                              className={`text-[10px] font-bold whitespace-nowrap ${
                                active ? 'text-[#C6FF33]' : 'text-white/70'
                              }`}
                            >
                              {cat.label}
                            </span>
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  {/* 4. MINIMALIST BENTO SPOTLIGHT (Compact Asymmetric Grid on 'All') */}
                  {activeCategory === 'All' && (
                    <section aria-label="Spotlight kitchens" className="grid grid-cols-12 gap-2.5">
                      <Link
                        href={`/restaurant/${featuredPrimary.id}`}
                        className="col-span-7 relative h-48 rounded-[22px] bg-[#2F1342] border border-white/[0.08] overflow-hidden group flex flex-col justify-between p-3"
                      >
                        <img
                          src={featuredPrimary.heroImage}
                          alt={featuredPrimary.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#190726] via-[#190726]/30 to-transparent" />
                        <div className="relative z-10 flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-black">
                            ₹0 FEE
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#230C33]/80 font-mono text-[10px] font-bold">
                            {featuredPrimary.rating} ★
                          </span>
                        </div>
                        <div className="relative z-10">
                          <div className="font-mono text-[10px] text-[#FF4D3D] font-bold">
                            {featuredPrimary.eta}
                          </div>
                          <div className="text-base font-extrabold text-[#FAF8F5] leading-tight">
                            {featuredPrimary.name}
                          </div>
                          <div className="font-mono text-[11px] text-white/75 mt-0.5">
                            From ₹{featuredPrimary.startingPrice}
                          </div>
                        </div>
                      </Link>

                      <div className="col-span-5 flex flex-col gap-2.5">
                        {featuredSide.map((rest) => (
                          <Link
                            key={rest.id}
                            href={`/restaurant/${rest.id}`}
                            className="flex-1 relative rounded-[20px] bg-[#2F1342] border border-white/[0.08] overflow-hidden group flex flex-col justify-between p-2.5"
                          >
                            <img
                              src={rest.heroImage}
                              alt={rest.name}
                              className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#190726] via-[#190726]/40 to-transparent" />
                            <div className="relative z-10 flex justify-end">
                              <span className="px-1.5 py-0.5 rounded-full bg-[#230C33]/85 font-mono text-[9px] font-bold text-[#C6FF33]">
                                {rest.rating} ★
                              </span>
                            </div>
                            <div className="relative z-10">
                              <div className="text-xs font-extrabold text-[#FAF8F5] leading-tight truncate">
                                {rest.name}
                              </div>
                              <div className="font-mono text-[10px] text-white/75">
                                {rest.eta} • ₹{rest.startingPrice}+
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}
                </>
              )}

              {/* Search Tab Popular Cravings */}
              {activeTab === 'search' && (
                <div className="flex flex-wrap gap-1.5">
                  {['Smash', 'Biryani', 'Tacos', 'Brownie', 'Fries', 'Paneer'].map((term) => (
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

              {/* 5. MINIMALIST RESTAURANTS NEAR YOU (Opens Full Restaurant Page) */}
              <section aria-label="Local kitchens" className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
                    {activeCategory === 'All'
                      ? `All Kitchens (${filteredRestaurants.length})`
                      : `${activeCategory} Kitchens`}
                  </h3>
                  <span className="font-mono text-[10px] text-[#C6FF33]">Dine-in prices</span>
                </div>

                <div className="space-y-2.5">
                  {filteredRestaurants.map((rest) => (
                    <Link
                      key={rest.id}
                      href={`/restaurant/${rest.id}`}
                      className="block rounded-[22px] bg-[#2F1342] border border-white/[0.08] hover:border-white/25 p-3 transition-colors group"
                    >
                      <div className="flex items-center gap-3.5">
                        <img
                          src={rest.heroImage}
                          alt={rest.name}
                          className="w-20 h-20 rounded-2xl object-cover flex-shrink-0 group-hover:scale-[1.03] transition-transform"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2">
                            <h4 className="text-sm font-extrabold text-[#FAF8F5] truncate">
                              {rest.name}
                            </h4>
                            <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#230C33] font-mono text-[10px] font-extrabold text-[#C6FF33] flex-shrink-0">
                              {rest.rating} <Star size={9} className="fill-[#C6FF33]" />
                            </span>
                          </div>

                          <p className="text-[11px] text-white/60 truncate mt-0.5">
                            {rest.cuisine}
                          </p>

                          <div className="mt-2 flex items-center justify-between text-[10px] font-mono">
                            <span className="text-white/70 inline-flex items-center gap-1">
                              <Clock size={10} className="text-[#FF4D3D]" /> {rest.eta} • ₹
                              {rest.startingPrice}+
                            </span>
                            <span className="text-[#FF4D3D] font-bold inline-flex items-center gap-0.5">
                              Menu <ChevronRight size={12} />
                            </span>
                          </div>
                        </div>
                      </div>
                    </Link>
                  ))}
                </div>
              </section>

              {/* 6. QUICK DISH PICKS (Compact Feed matching active category / search) */}
              <section aria-label="Popular dishes" className="space-y-2.5">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
                    {searchQuery.trim()
                      ? `Dishes matching “${searchQuery.trim()}”`
                      : activeCategory === 'All'
                        ? 'Quick Add Dishes'
                        : `${activeCategory} Picks`}
                  </h3>
                  <span className="font-mono text-[10px] text-white/50">
                    {filteredDishes.length} items
                  </span>
                </div>

                {filteredDishes.length === 0 ? (
                  <div className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-6 text-center text-xs text-white/65">
                    No dishes match “{searchQuery}”. Try Smash, Biryani, Tacos, or Brownie.
                  </div>
                ) : (
                  <div className="space-y-2">
                    {filteredDishes.map((dish) => (
                      <motion.div
                        key={dish.id}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => openDishDrawer(dish)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && openDishDrawer(dish)}
                        className="rounded-[20px] bg-[#2F1342] border border-white/[0.08] hover:border-white/20 p-2.5 flex items-center gap-3 cursor-pointer transition-colors"
                      >
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-16 h-16 rounded-2xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-extrabold text-[#FAF8F5] truncate">
                            {dish.name}
                          </div>
                          <div className="text-[11px] text-white/55 truncate">
                            {dish.restaurant} • {dish.prepTime}
                          </div>
                          <div className="mt-1 flex items-center justify-between">
                            <div className="font-mono text-xs font-black text-[#FAF8F5] tabular-price">
                              ₹{dish.price}
                              <span className="text-[10px] text-white/35 line-through ml-1.5">
                                ₹{dish.price + dish.legacyExtra}
                              </span>
                            </div>
                            <button
                              type="button"
                              onClick={(e) => quickAddDish(e, dish)}
                              aria-label={`Add ${dish.name}`}
                              className="px-2.5 py-1 rounded-full bg-[#FF4D3D] text-white font-mono text-[10px] font-extrabold active:scale-90 transition-transform inline-flex items-center gap-0.5"
                            >
                              <Plus size={10} strokeWidth={3} /> ADD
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
                    Total Saved vs Legacy Apps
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

      {/* 7. STICKY FLOATING CHECKOUT PILL & 4-TAB BOTTOM NAV */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pt-3 pb-[calc(0.85rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-[#230C33] via-[#230C33]/88 to-transparent pointer-events-none">
        <div className="max-w-md mx-auto space-y-2 pointer-events-auto">
          {cartCount > 0 && (
            <motion.button
              initial={{ y: 18, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              whileTap={{ scale: 0.97 }}
              type="button"
              onClick={() => router.push('/checkout')}
              className="w-full py-3 px-4 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] text-white font-extrabold text-sm tracking-tight flex items-center justify-between shadow-coral-glow transition-colors"
            >
              <span className="flex items-center gap-2.5">
                <span className="relative">
                  <ShoppingBag size={17} />
                  <span className="absolute -top-1.5 -right-2 w-4 h-4 rounded-full bg-[#230C33] text-[#C6FF33] font-mono text-[9px] font-black flex items-center justify-center">
                    {cartCount}
                  </span>
                </span>
                <span className="font-mono tabular-price">Checkout • ₹{cartTotal}</span>
              </span>

              <span className="px-2.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black tabular-price inline-flex items-center gap-1">
                Save ₹{totalSaved} <ChevronRight size={11} />
              </span>
            </motion.button>
          )}

          <nav
            aria-label="Bottom Navigation"
            className="rounded-full bg-[#2F1342]/95 backdrop-blur-xl border border-white/10 px-3 py-1.5 grid grid-cols-4 gap-1 shadow-[0_12px_36px_rgba(0,0,0,0.45)]"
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
                  <Icon size={16} />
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
