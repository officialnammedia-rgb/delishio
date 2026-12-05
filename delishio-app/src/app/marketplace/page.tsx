'use client';

import React, { useMemo, useState } from 'react';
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
  ShieldCheck,
  Sparkles,
  Check,
  ArrowUpRight,
  Star,
  type LucideIcon,
} from 'lucide-react';
import {
  CATEGORY_PILLS,
  DELHI_LOCATIONS,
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
    orders,
  } = useDelishio();

  const [locationMenuOpen, setLocationMenuOpen] = useState(false);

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

  const searchedDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q && activeTab !== 'search') return [];
    return MARKETPLACE_MENU.filter((dish) => {
      const matchesCategory = activeCategory === 'All' || dish.category === activeCategory;
      const matchesSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.restaurant.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q);
      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, activeTab]);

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
  const featuredPrimary = RESTAURANTS[0];
  const featuredSide = [RESTAURANTS[1], RESTAURANTS[2]];

  return (
    <div className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] pb-36">
      <div className="w-full max-w-md md:max-w-xl mx-auto px-4 pt-3">
        {/* 1. CLEAN TOP HEADER & SEARCH */}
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
              placeholder="Search kitchens or dishes..."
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
              className="pt-4 space-y-5"
            >
              {/* HOME CURATED VIEW (Only when not searching) */}
              {activeTab === 'home' && !searchQuery.trim() && (
                <>
                  {/* 2. SIGNATURE ASYMMETRIC BENTO HERO (Minimal & Clean) */}
                  {activeCategory === 'All' && (
                    <section aria-label="Featured kitchens" className="grid grid-cols-12 gap-3">
                      <Link
                        href={`/restaurant/${featuredPrimary.id}`}
                        className="col-span-7 relative h-52 rounded-[24px] bg-[#2F1342] border border-white/[0.08] overflow-hidden group flex flex-col justify-between p-3.5"
                      >
                        <img
                          src={featuredPrimary.heroImage}
                          alt={featuredPrimary.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#190726] via-[#190726]/25 to-transparent" />
                        <div className="relative z-10 flex items-center justify-between">
                          <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-black">
                            REAL PRICE
                          </span>
                          <span className="px-2 py-0.5 rounded-full bg-[#230C33]/85 font-mono text-[10px] font-bold">
                            {featuredPrimary.rating} ★
                          </span>
                        </div>
                        <div className="relative z-10">
                          <div className="text-lg font-extrabold text-[#FAF8F5] leading-tight">
                            {featuredPrimary.name}
                          </div>
                          <div className="font-mono text-[11px] text-white/75 mt-0.5">
                            {featuredPrimary.eta} • ₹{featuredPrimary.startingPrice}+
                          </div>
                        </div>
                      </Link>

                      <div className="col-span-5 flex flex-col gap-3">
                        {featuredSide.map((rest) => (
                          <Link
                            key={rest.id}
                            href={`/restaurant/${rest.id}`}
                            className="flex-1 relative rounded-[22px] bg-[#2F1342] border border-white/[0.08] overflow-hidden group flex flex-col justify-between p-3"
                          >
                            <img
                              src={rest.heroImage}
                              alt={rest.name}
                              className="absolute inset-0 w-full h-full object-cover opacity-85 group-hover:scale-105 transition-transform duration-500"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-[#190726] via-[#190726]/35 to-transparent" />
                            <div className="relative z-10 flex justify-end">
                              <span className="px-1.5 py-0.5 rounded-full bg-[#230C33]/85 font-mono text-[9px] font-bold text-[#C6FF33]">
                                {rest.rating} ★
                              </span>
                            </div>
                            <div className="relative z-10">
                              <div className="text-xs font-extrabold text-[#FAF8F5] leading-tight truncate">
                                {rest.name}
                              </div>
                              <div className="font-mono text-[10px] text-white/70">
                                {rest.eta}
                              </div>
                            </div>
                          </Link>
                        ))}
                      </div>
                    </section>
                  )}

                  {/* 3. CRISP ELECTRIC LIME TRUST STRIP */}
                  <section
                    aria-label="Zero platform fee guarantee"
                    className="rounded-[20px] bg-[#C6FF33] text-[#230C33] px-4 py-3 shadow-lime-glow flex items-center justify-between gap-3"
                  >
                    <div>
                      <div className="font-mono text-xs font-black tracking-tight uppercase">
                        ₹0 PLATFORM FEE • EXACT MENU PRICE
                      </div>
                      <div className="text-[11px] font-bold text-[#230C33]/80">
                        No hidden costs. Real transparency.
                      </div>
                    </div>
                    <div className="w-8 h-8 rounded-full bg-[#230C33] text-[#C6FF33] flex items-center justify-center flex-shrink-0">
                      <ShieldCheck size={16} />
                    </div>
                  </section>

                  {/* 4. SLEEK CATEGORY PILL BAR */}
                  <section aria-label="Food categories">
                    <div className="flex items-center gap-2 overflow-x-auto no-scrollbar py-0.5">
                      {CATEGORY_PILLS.map((cat) => {
                        const active = activeCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() =>
                              setActiveCategory(active && cat.id !== 'All' ? 'All' : cat.id)
                            }
                            className={`inline-flex items-center gap-2 pl-1.5 pr-3.5 py-1.5 rounded-full border text-xs font-bold whitespace-nowrap transition-all flex-shrink-0 ${
                              active
                                ? 'bg-[#FF4D3D] border-[#FF4D3D] text-white shadow-coral-glow'
                                : 'bg-[#2F1342] border-white/[0.08] text-white/75 hover:border-white/25'
                            }`}
                          >
                            <img
                              src={cat.image}
                              alt=""
                              className="w-6 h-6 rounded-full object-cover"
                            />
                            <span>{cat.label}</span>
                          </button>
                        );
                      })}
                    </div>
                  </section>
                </>
              )}

              {/* SEARCH TAB QUICK TAGS */}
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

              {/* 5. SQUARE BENTO RESTAURANT GRID (Calm, Minimal, Zero Clutter) */}
              <section aria-label="Kitchens near you" className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
                    {activeCategory === 'All' ? 'Kitchens Near You' : activeCategory}
                  </h3>
                  <span className="font-mono text-[10px] text-white/50">
                    {filteredRestaurants.length} open
                  </span>
                </div>

                {filteredRestaurants.length === 0 ? (
                  <div className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-6 text-center text-xs text-white/60">
                    No kitchens match your filter right now.
                  </div>
                ) : (
                  <div className="grid grid-cols-2 gap-3.5">
                    {filteredRestaurants.map((rest) => (
                      <Link
                        key={rest.id}
                        href={`/restaurant/${rest.id}`}
                        className="relative aspect-square rounded-[24px] bg-[#2F1342] border border-white/[0.08] hover:border-white/25 overflow-hidden group flex flex-col justify-between p-3.5 transition-colors"
                      >
                        <img
                          src={rest.heroImage}
                          alt={rest.name}
                          className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#160521] via-[#160521]/30 to-transparent" />

                        <div className="relative z-10 flex justify-end">
                          <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full bg-[#230C33]/85 backdrop-blur-md font-mono text-[10px] font-extrabold text-[#C6FF33]">
                            {rest.rating} <Star size={9} className="fill-[#C6FF33]" />
                          </span>
                        </div>

                        <div className="relative z-10">
                          <h4 className="text-sm font-extrabold text-[#FAF8F5] leading-tight truncate">
                            {rest.name}
                          </h4>
                          <p className="font-mono text-[10px] text-white/75 mt-0.5 truncate">
                            {rest.eta} • ₹{rest.startingPrice}+
                          </p>
                        </div>
                      </Link>
                    ))}
                  </div>
                )}
              </section>

              {/* DISH SEARCH RESULTS (Only shown when actively searching or in Search tab) */}
              {searchedDishes.length > 0 && (
                <section aria-label="Dish matches" className="space-y-2.5 pt-1">
                  <h3 className="text-sm font-extrabold tracking-tight text-[#FAF8F5]">
                    Dishes ({searchedDishes.length})
                  </h3>
                  <div className="space-y-2">
                    {searchedDishes.map((dish) => (
                      <motion.div
                        key={dish.id}
                        whileTap={{ scale: 0.99 }}
                        onClick={() => openDishDrawer(dish)}
                        role="button"
                        tabIndex={0}
                        onKeyDown={(e) => e.key === 'Enter' && openDishDrawer(dish)}
                        className="rounded-[20px] bg-[#2F1342] border border-white/[0.08] p-2.5 flex items-center gap-3 cursor-pointer"
                      >
                        <img
                          src={dish.image}
                          alt={dish.name}
                          className="w-14 h-14 rounded-2xl object-cover flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <div className="text-xs font-extrabold text-[#FAF8F5] truncate">
                            {dish.name}
                          </div>
                          <div className="text-[11px] text-white/55 truncate">
                            {dish.restaurant}
                          </div>
                          <div className="font-mono text-xs font-black text-[#FAF8F5] mt-0.5 tabular-price">
                            ₹{dish.price}
                          </div>
                        </div>
                        <button
                          type="button"
                          onClick={(e) => quickAddDish(e, dish)}
                          aria-label={`Add ${dish.name}`}
                          className="px-3 py-1.5 rounded-full bg-[#FF4D3D] text-white font-mono text-[10px] font-extrabold inline-flex items-center gap-0.5"
                        >
                          <Plus size={10} strokeWidth={3} /> ADD
                        </button>
                      </motion.div>
                    ))}
                  </div>
                </section>
              )}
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

      {/* 6. FLOATING CHECKOUT PILL & 4-TAB BOTTOM NAV */}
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
