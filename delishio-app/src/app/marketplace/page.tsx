'use client';

import React, { useEffect, useMemo, useRef, useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import {
  MapPin,
  ChevronDown,
  Search,
  Mic,
  LayoutGrid,
  BadgePercent,
  Tag,
  ChefHat,
  Zap,
  Moon,
  Cookie,
  Heart,
  Plus,
  Home,
  ReceiptText,
  User,
  Store,
  Sparkles,
  Check,
  ArrowUpRight,
  Star,
  X,
  Award,
  type LucideIcon,
} from 'lucide-react';
import {
  DELHI_LOCATIONS,
  MARKETPLACE_MENU,
  RESTAURANTS,
  DishItem,
  HomeCategoryTab,
} from '@/data/marketplaceData';
import { useDelishio, ActiveTab, DeliveryFilterMode } from '@/context/DelishioContext';
import { DelishioWordmark } from '@/components/DelishioWordmark';
import { GenZCartoonBanner } from '@/components/GenZCartoonBanner';

const HOME_CATEGORIES: { id: HomeCategoryTab; label: string; icon: LucideIcon }[] = [
  { id: 'All', label: 'All', icon: LayoutGrid },
  { id: 'Under ₹199', label: '₹149 Store', icon: BadgePercent },
  { id: 'Offers', label: 'Offers', icon: Tag },
  { id: 'Gourmet', label: 'Gourmet', icon: ChefHat },
  { id: 'Fast 15m', label: 'Fast 15m', icon: Zap },
  { id: 'Late Night', label: 'Late Night', icon: Moon },
  { id: 'Desserts', label: 'Desserts', icon: Cookie },
];

const STICKY_FOOD_PLATES: { id: HomeCategoryTab; label: string; image?: string }[] = [
  { id: 'Under ₹199', label: 'Meals' },
  { id: 'Burgers', label: 'Burger', image: '/images/smash-burger-hero.jpg' },
  { id: 'Biryani & Bowls', label: 'Biryani', image: '/images/biryani-thumb.webp' },
  { id: 'Bakes & Melts', label: 'Melts', image: '/images/buns-bakes.jpg' },
  { id: 'Fries & Tacos', label: 'Tacos', image: '/images/tandoori-bowl.jpg' },
  { id: 'Desserts', label: 'Dessert', image: '/images/cocoa-dessert.jpg' },
];

export default function MarketplaceScreen() {
  const router = useRouter();
  const {
    location,
    setLocation,
    activeTab,
    setActiveTab,
    activeCategory,
    setActiveCategory,
    vegOnly,
    toggleVegOnly,
    deliveryFilter,
    setDeliveryFilter,
    favorites,
    toggleFavorite,
    searchQuery,
    setSearchQuery,
    openDishDrawer,
    openPartnerModal,
    cart,
    addOrUpdateCart,
    clearCart,
    cartTotal,
    cartCount,
    totalSaved,
    orders,
  } = useDelishio();

  const [locationMenuOpen, setLocationMenuOpen] = useState(false);
  const [filterBlurPulse, setFilterBlurPulse] = useState(false);
  const [listeningMic, setListeningMic] = useState(false);
  const [scrolledPastBestsellers, setScrolledPastBestsellers] = useState(false);
  const bestsellerRef = useRef<HTMLElement | null>(null);

  useEffect(() => {
    const onScroll = () => {
      if (!bestsellerRef.current) {
        setScrolledPastBestsellers(false);
        return;
      }
      const bottom = bestsellerRef.current.getBoundingClientRect().bottom;
      setScrolledPastBestsellers((prev) => {
        if (!prev && bottom <= 132) return true;
        if (prev && bottom > 148) return false;
        return prev;
      });
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const triggerSmoothBlur = () => {
    setFilterBlurPulse(true);
    setTimeout(() => setFilterBlurPulse(false), 210);
  };

  const handleVegToggle = () => {
    triggerSmoothBlur();
    toggleVegOnly();
  };

  const handleDeliverySwitch = (mode: DeliveryFilterMode) => {
    if (mode === deliveryFilter) return;
    triggerSmoothBlur();
    setDeliveryFilter(mode);
  };

  const handleCategorySelect = (cat: HomeCategoryTab) => {
    if (cat === activeCategory) return;
    triggerSmoothBlur();
    setActiveCategory(cat);
  };

  const handleVoiceMic = () => {
    type SpeechRecCtor = new () => {
      lang: string;
      interimResults: boolean;
      onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
      onerror: () => void;
      onend: () => void;
      start: () => void;
    };

    const win = window as unknown as {
      SpeechRecognition?: SpeechRecCtor;
      webkitSpeechRecognition?: SpeechRecCtor;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;

    if (SpeechRec) {
      try {
        const rec = new SpeechRec();
        rec.lang = 'en-IN';
        rec.interimResults = false;
        setListeningMic(true);
        rec.onresult = (event) => {
          const text = event.results?.[0]?.[0]?.transcript ?? '';
          if (text) setSearchQuery(text);
          setListeningMic(false);
        };
        rec.onerror = () => setListeningMic(false);
        rec.onend = () => setListeningMic(false);
        rec.start();
        return;
      } catch {
        setListeningMic(false);
      }
    }

    // Fallback smart listening pulse when SpeechRecognition isn't available
    setListeningMic(true);
    setTimeout(() => {
      setListeningMic(false);
      setSearchQuery(searchQuery ? '' : 'Smash');
    }, 650);
  };

  // Filtered + Sorted Restaurants for Bestsellers+Ads Scroller & Horizontal Kitchens List
  const filteredRestaurants = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();

    const list = RESTAURANTS.filter((rest) => {
      // Veg toggle check: verify restaurant has at least 1 veg dish
      if (vegOnly) {
        const hasVegDish = MARKETPLACE_MENU.some(
          (d) => d.restaurantId === rest.id && d.isVeg
        );
        if (!hasVegDish) return false;
      }

      // Category tab matching
      if (activeCategory === 'Under ₹199' && rest.startingPrice > 199) return false;
      if (activeCategory === 'Offers' && rest.maxSavingsAmount < 110) return false;
      if (activeCategory === 'Gourmet' && !rest.isGourmet) return false;
      if (activeCategory === 'Fast 15m' && rest.etaMinutes > 18) return false;
      if (
        activeCategory !== 'All' &&
        activeCategory !== 'Under ₹199' &&
        activeCategory !== 'Offers' &&
        activeCategory !== 'Gourmet' &&
        activeCategory !== 'Fast 15m' &&
        !rest.categories.includes(activeCategory)
      ) {
        return false;
      }

      // Segmented filter: MIN ₹100 OFF vs FAST DELIVERY
      if (deliveryFilter === 'min100' && rest.maxSavingsAmount < 100) {
        // Keep Cocoa & Crumb out of >= 100 savings when min100 filter is active
        return false;
      }
      if (deliveryFilter === 'fast' && rest.etaMinutes > 18) {
        return false;
      }

      if (!q) return true;
      const matchesRest =
        rest.name.toLowerCase().includes(q) || rest.cuisine.toLowerCase().includes(q);
      const matchesDish = MARKETPLACE_MENU.some(
        (d) =>
          d.restaurantId === rest.id &&
          (!vegOnly || d.isVeg) &&
          (d.name.toLowerCase().includes(q) || d.category.toLowerCase().includes(q))
      );
      return matchesRest || matchesDish;
    });

    // Dynamic sorting by active segmented filter
    return [...list].sort((a, b) => {
      if (deliveryFilter === 'fast') return a.etaMinutes - b.etaMinutes;
      return b.maxSavingsAmount - a.maxSavingsAmount;
    });
  }, [activeCategory, deliveryFilter, searchQuery, vegOnly]);

  const searchedDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    if (!q && activeTab !== 'search') return [];
    return MARKETPLACE_MENU.filter((dish) => {
      if (vegOnly && !dish.isVeg) return false;
      const matchesSearch =
        !q ||
        dish.name.toLowerCase().includes(q) ||
        dish.restaurant.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q);
      return matchesSearch;
    });
  }, [searchQuery, activeTab, vegOnly]);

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
  const primaryCartItem = cart[0]?.dish;

  return (
    <div className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] pb-40">
      <div className="w-full max-w-md md:max-w-xl mx-auto px-4 pt-3">
        {/* 1. COMPACT TOP BAR + SEARCH WITH MIC & VEG TOGGLE */}
        <header className="sticky top-0 z-30 -mx-4 px-4 pt-1 pb-2.5 bg-[#230C33]/94 backdrop-blur-xl border-b border-white/[0.06] space-y-2.5">
          {/* Row 1: Wordmark + Location + 10-12% Partner */}
          <div className="flex items-center justify-between gap-2">
            <Link
              href="/"
              aria-label="Back to Welcome Screen"
              className="inline-flex items-center active:scale-95 transition-transform"
            >
              <DelishioWordmark variant="light" className="h-5 w-auto" />
            </Link>

            <div className="flex items-center gap-1.5">
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setLocationMenuOpen((o) => !o)}
                  className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2F1342] border border-white/[0.08] text-[11px] font-semibold text-[#FAF8F5] max-w-[148px]"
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
                className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full bg-[#2F1342] border border-white/[0.08] hover:border-[#FF4D3D] text-[10px] font-mono font-bold text-[#FAF8F5] whitespace-nowrap"
              >
                <Store size={11} className="text-[#FF4D3D]" />
                <span className="text-[#C6FF33]">10–12%</span>
              </button>
            </div>
          </div>

          {/* Row 2: Search Bar (with Mic) + Side VEG Switch Card */}
          <div className="flex items-stretch gap-2">
            <div className="flex-1 flex items-center rounded-2xl bg-[#2F1342] border border-white/[0.10] px-3 py-2 focus-within:border-[#FF4D3D] transition-colors">
              <Search size={16} className="text-white/50 flex-shrink-0" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => {
                  setSearchQuery(e.target.value);
                  if (activeTab !== 'home' && activeTab !== 'search') {
                    setActiveTab('home');
                  }
                }}
                placeholder={listeningMic ? 'Listening...' : "Try 'Smash Burger'"}
                className="flex-1 min-w-0 bg-transparent px-2.5 text-xs sm:text-sm text-[#FAF8F5] placeholder:text-white/45 focus:outline-none"
              />
              {searchQuery && (
                <button
                  type="button"
                  onClick={() => setSearchQuery('')}
                  aria-label="Clear search"
                  className="p-1 text-white/45 hover:text-white"
                >
                  <X size={13} />
                </button>
              )}
              <span className="w-[1px] h-5 bg-white/10 mx-1.5" />
              <button
                type="button"
                onClick={handleVoiceMic}
                aria-label="Voice search"
                className={`p-1 rounded-full transition-all ${
                  listeningMic
                    ? 'bg-[#FF4D3D] text-white scale-110 animate-pulse'
                    : 'text-[#FF4D3D] hover:bg-white/5'
                }`}
              >
                <Mic size={16} />
              </button>
            </div>

            {/* VEG Mode Switch Box */}
            <button
              type="button"
              onClick={handleVegToggle}
              aria-pressed={vegOnly}
              className={`w-[62px] rounded-2xl border flex flex-col items-center justify-center gap-1 py-1.5 transition-all flex-shrink-0 ${
                vegOnly
                  ? 'bg-[#C6FF33]/15 border-[#C6FF33] shadow-[0_0_14px_rgba(198,255,51,0.28)]'
                  : 'bg-[#2F1342] border-white/[0.10]'
              }`}
            >
              <span
                className={`font-mono text-[9px] font-black tracking-wider ${
                  vegOnly ? 'text-[#C6FF33]' : 'text-white/75'
                }`}
              >
                VEG
              </span>
              {/* Pill Switch */}
              <div
                className={`w-9 h-4.5 p-0.5 rounded-full border flex items-center transition-colors ${
                  vegOnly
                    ? 'bg-[#C6FF33] border-[#C6FF33] justify-end'
                    : 'bg-[#230C33] border-white/25 justify-start'
                }`}
              >
                <motion.span
                  layout
                  transition={{ type: 'spring', stiffness: 500, damping: 32 }}
                  className={`w-3.5 h-3.5 rounded-full flex items-center justify-center ${
                    vegOnly ? 'bg-[#230C33]' : 'bg-[#C6FF33]'
                  }`}
                >
                  <span
                    className={`w-1.5 h-1.5 rounded-full ${
                      vegOnly ? 'bg-[#C6FF33]' : 'bg-[#230C33]'
                    }`}
                  />
                </motion.span>
              </div>
            </button>
          </div>

          {/* Sticky Docked Filter Header when scrolled past Bestsellers into All Kitchens */}
          <AnimatePresence>
            {scrolledPastBestsellers && activeTab === 'home' && !searchQuery.trim() && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: 'auto' }}
                exit={{ opacity: 0, height: 0 }}
                transition={{ duration: 0.2 }}
                className="overflow-hidden border-t border-white/[0.06] pt-2 -mx-4 px-4"
              >
                {/* Row 1: Compact Text Underline Tabs */}
                <div className="flex items-center gap-4 overflow-x-auto no-scrollbar border-b border-white/[0.06]">
                  {HOME_CATEGORIES.slice(0, 6).map((cat) => {
                    const active = activeCategory === cat.id;
                    return (
                      <button
                        key={`sticky-${cat.id}`}
                        type="button"
                        onClick={() => handleCategorySelect(cat.id)}
                        className={`relative pb-2 text-xs font-extrabold whitespace-nowrap transition-colors ${
                          active ? 'text-[#FF4D3D]' : 'text-white/55 hover:text-white/85'
                        }`}
                      >
                        {cat.label}
                        {active && (
                          <motion.span
                            layoutId="stickyCategoryUnderline"
                            className="absolute bottom-0 left-0 right-0 h-[2.5px] rounded-full bg-[#FF4D3D]"
                          />
                        )}
                      </button>
                    );
                  })}
                </div>

                {/* Row 2: Circular Dish Plate Icons */}
                <div className="flex items-center justify-between gap-2.5 overflow-x-auto no-scrollbar pt-2.5 pb-1">
                  {STICKY_FOOD_PLATES.map((item) => {
                    const active = activeCategory === item.id;
                    return (
                      <button
                        key={`plate-${item.id}`}
                        type="button"
                        onClick={() =>
                          handleCategorySelect(active ? 'All' : item.id)
                        }
                        className="flex flex-col items-center gap-1 flex-shrink-0 group"
                      >
                        {item.image ? (
                          <div
                            className={`w-12 h-12 rounded-full p-0.5 border transition-all ${
                              active
                                ? 'border-[#C6FF33] bg-[#C6FF33]/20 scale-105 shadow-lime-glow'
                                : 'border-white/15 bg-[#2F1342] group-hover:border-white/35'
                            }`}
                          >
                            <img
                              src={item.image}
                              alt={item.label}
                              className="w-full h-full rounded-full object-cover"
                            />
                          </div>
                        ) : (
                          <div
                            className={`w-12 h-12 rounded-2xl flex flex-col items-center justify-center border font-mono leading-none transition-all ${
                              active
                                ? 'bg-[#C6FF33] text-[#230C33] border-[#C6FF33] shadow-lime-glow scale-105'
                                : 'bg-gradient-to-br from-[#FF4D3D] to-[#9E2118] text-white border-white/15'
                            }`}
                          >
                            <span className="text-[8px] font-bold uppercase opacity-90">
                              under
                            </span>
                            <span className="text-[11px] font-black mt-0.5">₹199</span>
                          </div>
                        )}
                        <span
                          className={`text-[10px] font-bold whitespace-nowrap ${
                            active ? 'text-[#C6FF33]' : 'text-white/75'
                          }`}
                        >
                          {item.label}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </header>

        <AnimatePresence mode="wait">
          {(activeTab === 'home' || activeTab === 'search') && (
            <motion.main
              key="discovery"
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              className="pt-2 space-y-4"
            >
              {activeTab === 'home' && !searchQuery.trim() && (
                <>
                  {/* 2. UNDERLINE ICON CATEGORY TABS (Directly above Banner matching framework) */}
                  <section aria-label="Categories" className="-mx-4 px-4 border-b border-white/[0.06]">
                    <div className="flex items-stretch justify-between gap-1 overflow-x-auto no-scrollbar">
                      {HOME_CATEGORIES.map((cat) => {
                        const Icon = cat.icon;
                        const active = activeCategory === cat.id;
                        return (
                          <button
                            key={cat.id}
                            type="button"
                            onClick={() => handleCategorySelect(cat.id)}
                            className={`relative flex-shrink-0 flex flex-col items-center justify-center gap-1 px-3 py-2 rounded-t-xl transition-all ${
                              active
                                ? 'bg-gradient-to-b from-white/[0.08] to-transparent text-[#FAF8F5]'
                                : 'text-white/50 hover:text-white/80'
                            }`}
                          >
                            <Icon
                              size={18}
                              className={active ? 'text-[#C6FF33]' : 'text-white/55'}
                            />
                            <span className="text-[10px] font-bold whitespace-nowrap">
                              {cat.label}
                            </span>
                            {active && (
                              <motion.span
                                layoutId="categoryUnderline"
                                className="absolute bottom-0 left-2 right-2 h-[3px] rounded-full bg-[#C6FF33] shadow-lime-glow"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </section>

                  {/* 3. ANIMATED CARTOONISH GEN-Z HERO BANNER */}
                  <GenZCartoonBanner />
                </>
              )}

              {/* SEARCH TAB QUICK TAGS */}
              {activeTab === 'search' && (
                <div className="flex flex-wrap gap-1.5 pt-1">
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
                </div>
              )}

              {/* 4. SEGMENTED FILTER PILL: MIN ₹100 OFF vs FAST DELIVERY */}
              <section aria-label="Quick offer and speed toggle" className="pt-0.5">
                <div className="relative rounded-full bg-[#2F1342] border border-white/[0.08] p-1 grid grid-cols-2">
                  {(
                    [
                      { id: 'min100', label: 'MIN ₹100 SAVED' },
                      { id: 'fast', label: 'FAST DELIVERY' },
                    ] as { id: DeliveryFilterMode; label: string }[]
                  ).map((option) => {
                    const active = deliveryFilter === option.id;
                    return (
                      <button
                        key={option.id}
                        type="button"
                        onClick={() => handleDeliverySwitch(option.id)}
                        className={`relative z-10 py-2 rounded-full font-mono text-[11px] font-black tracking-tight transition-colors ${
                          active ? 'text-[#FF4D3D]' : 'text-white/60 hover:text-white/85'
                        }`}
                      >
                        {active && (
                          <motion.span
                            layoutId="deliverySegmentPill"
                            transition={{ type: 'spring', stiffness: 420, damping: 32 }}
                            className="absolute inset-0 -z-10 rounded-full bg-[#230C33] border border-[#FF4D3D]/50 shadow-[0_2px_10px_rgba(255,77,61,0.22)]"
                          />
                        )}
                        {option.label}
                      </button>
                    );
                  })}
                </div>
              </section>

              {/* BLUR-ANIMATED DYNAMIC FEED CONTAINER (Smooth transition on VEG / Filter toggles!) */}
              <motion.div
                animate={{
                  filter: filterBlurPulse ? 'blur(8px)' : 'blur(0px)',
                  opacity: filterBlurPulse ? 0.55 : 1,
                }}
                transition={{ duration: 0.2, ease: 'easeOut' }}
                className="space-y-5"
              >
                {/* 5. SCROLLABLE BESTSELLERS + FEATURED/AD RESTAURANTS ROW */}
                {filteredRestaurants.length > 0 && (
                  <section
                    ref={bestsellerRef}
                    aria-label="Bestsellers and featured kitchens"
                    className="space-y-2.5"
                  >
                    <div className="flex items-center justify-between">
                      <h3 className="text-xs font-mono uppercase tracking-wider text-white/60 font-bold">
                        Bestsellers &amp; Spotlight
                      </h3>
                      <span className="font-mono text-[10px] text-[#C6FF33]">
                        {vegOnly ? 'PURE VEG PICKS' : `${filteredRestaurants.length} kitchens`}
                      </span>
                    </div>

                    <div className="flex gap-3 overflow-x-auto no-scrollbar snap-x snap-mandatory pb-1">
                      {filteredRestaurants.map((rest) => {
                        const isFav = favorites.includes(rest.id);
                        return (
                          <div
                            key={`row-${rest.id}`}
                            className="relative w-[138px] aspect-[4/5] flex-shrink-0 snap-start rounded-[22px] bg-[#2F1342] border border-white/[0.08] overflow-hidden group"
                          >
                            <Link
                              href={`/restaurant/${rest.id}`}
                              className="block w-full h-full relative"
                            >
                              <img
                                src={rest.heroImage}
                                alt={rest.name}
                                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-[#12041C] via-[#12041C]/25 to-transparent" />

                              {/* Bottom Offer Overlay like reference cards */}
                              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                                <div className="font-mono text-[11px] font-black text-[#C6FF33] leading-none tracking-tight">
                                  {deliveryFilter === 'fast'
                                    ? `${rest.etaMinutes} MINS`
                                    : rest.promoHeadline}
                                </div>
                                <div className="text-[11px] font-extrabold text-[#FAF8F5] truncate mt-1">
                                  {rest.name}
                                </div>
                                <div className="flex items-center justify-between mt-0.5">
                                  <span className="font-mono text-[9px] text-white/70 truncate">
                                    {rest.rating} ★ • ₹{rest.startingPrice}+
                                  </span>
                                  <span className="font-mono text-[8px] px-1 py-0.5 rounded bg-black/50 text-white/60 uppercase">
                                    {rest.isAd ? 'AD' : 'DIRECT'}
                                  </span>
                                </div>
                              </div>
                            </Link>

                            {/* Interactive Favorite Heart */}
                            <button
                              type="button"
                              onClick={(e) => {
                                e.stopPropagation();
                                toggleFavorite(rest.id);
                              }}
                              aria-label={`Favorite ${rest.name}`}
                              className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#230C33]/75 backdrop-blur-md flex items-center justify-center border border-white/10 active:scale-90 transition-transform"
                            >
                              <Heart
                                size={13}
                                className={
                                  isFav ? 'fill-[#FF4D3D] text-[#FF4D3D]' : 'text-white/85'
                                }
                              />
                            </button>
                          </div>
                        );
                      })}
                    </div>
                  </section>
                )}

                {/* 6. EDITORIAL HORIZONTAL KITCHENS LIST (Matches reference anatomy in Dark-Mode Luxury) */}
                <section aria-label="Kitchens near you" className="space-y-3.5">
                  <div>
                    <h3 className="text-base font-extrabold tracking-tight text-[#FAF8F5]">
                      {activeCategory === 'All'
                        ? `${filteredRestaurants.length} kitchens to explore`
                        : `${activeCategory} Kitchens`}
                    </h3>
                    <p className="text-xs text-white/50">
                      Exact dine-in menu prices
                    </p>
                  </div>

                  {filteredRestaurants.length === 0 ? (
                    <div className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-6 text-center text-xs text-white/60 space-y-2">
                      <div>No kitchens match this filter combo.</div>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveCategory('All');
                          setSearchQuery('');
                          if (vegOnly) toggleVegOnly();
                        }}
                        className="px-4 py-1.5 rounded-full bg-[#FF4D3D] text-white font-bold text-xs"
                      >
                        Reset Filters
                      </button>
                    </div>
                  ) : (
                    <div className="space-y-4">
                      {filteredRestaurants.map((rest) => {
                        const isFav = favorites.includes(rest.id);
                        return (
                          <div
                            key={rest.id}
                            className="rounded-[24px] bg-[#2F1342]/65 border border-white/[0.07] hover:border-white/20 p-2.5 flex items-center gap-3.5 transition-colors group"
                          >
                            {/* Tall Rounded Food Photo Left with Heart + Overlaid Deal */}
                            <div className="relative w-[124px] sm:w-[136px] h-[146px] sm:h-[154px] rounded-[20px] overflow-hidden flex-shrink-0">
                              <Link href={`/restaurant/${rest.id}`} className="block w-full h-full">
                                <img
                                  src={rest.heroImage}
                                  alt={rest.name}
                                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                                />
                                <div className="absolute inset-0 bg-gradient-to-t from-[#12041C] via-[#12041C]/20 to-transparent" />

                                <div className="absolute bottom-2.5 left-2.5 right-2.5">
                                  <div className="font-mono text-xs font-black text-[#FAF8F5] leading-none">
                                    {rest.promoHeadline}
                                  </div>
                                  <div className="font-mono text-[9px] font-bold text-[#C6FF33] mt-0.5 truncate">
                                    SAVE ₹{rest.maxSavingsAmount}
                                  </div>
                                </div>
                              </Link>

                              <button
                                type="button"
                                onClick={(e) => {
                                  e.stopPropagation();
                                  toggleFavorite(rest.id);
                                }}
                                aria-label={`Favorite ${rest.name}`}
                                className="absolute top-2 right-2 w-7 h-7 rounded-full bg-[#230C33]/70 backdrop-blur-md flex items-center justify-center border border-white/15 active:scale-90 transition-transform"
                              >
                                <Heart
                                  size={13}
                                  className={
                                    isFav ? 'fill-[#FF4D3D] text-[#FF4D3D]' : 'text-white/90'
                                  }
                                />
                              </button>
                            </div>

                            {/* Clean Editorial Details Column Right */}
                            <Link
                              href={`/restaurant/${rest.id}`}
                              className="flex-1 min-w-0 py-1 pr-1 flex flex-col justify-center"
                            >
                              <div className="inline-flex items-center gap-1 text-[11px] font-bold text-white/75">
                                <Award size={12} className="text-[#C6FF33] flex-shrink-0" />
                                <span className="truncate">{rest.awardTag}</span>
                              </div>

                              <h4 className="text-[17px] font-extrabold text-[#FAF8F5] tracking-tight leading-snug mt-0.5 truncate">
                                {rest.name}
                              </h4>

                              <div className="flex items-center gap-1.5 mt-1 text-xs font-mono font-bold text-[#FAF8F5]">
                                <span className="w-4 h-4 rounded-full bg-[#C6FF33] text-[#230C33] inline-flex items-center justify-center flex-shrink-0">
                                  <Star size={9} className="fill-[#230C33]" />
                                </span>
                                <span className="truncate">
                                  {rest.rating} ({rest.reviewsCount}+) • {rest.eta}
                                </span>
                              </div>

                              <p className="text-xs text-white/60 truncate mt-1.5">
                                {rest.cuisine}
                              </p>
                              <p className="text-[11px] text-white/45 truncate mt-0.5">
                                {rest.area} • {rest.distance}
                              </p>
                            </Link>
                          </div>
                        );
                      })}
                    </div>
                  )}
                </section>

                {/* DISH RESULTS WHEN SEARCHING */}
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
              </motion.div>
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

      {/* 7. REDESIGNED COMPACT FLOATING CHECKOUT DOCK + 4-TAB BOTTOM NAV */}
      <div className="fixed bottom-0 left-0 right-0 z-40 px-3.5 pt-3 pb-[calc(0.75rem+env(safe-area-inset-bottom))] bg-gradient-to-t from-[#230C33] via-[#230C33]/92 to-transparent pointer-events-none">
        <div className="max-w-md mx-auto space-y-2 pointer-events-auto">
          {/* Sleek Dark Aubergine Frosted Mini-Cart Pill matching screenshot architecture */}
          <AnimatePresence>
            {cartCount > 0 && primaryCartItem && (
              <motion.div
                initial={{ y: 16, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                exit={{ y: 16, opacity: 0 }}
                className="rounded-[20px] bg-[#2F1342]/96 backdrop-blur-xl border border-white/15 px-3 py-2 shadow-[0_12px_32px_rgba(0,0,0,0.5)] flex items-center justify-between gap-2.5"
              >
                <Link
                  href={`/restaurant/${primaryCartItem.restaurantId}`}
                  className="flex items-center gap-2.5 min-w-0 flex-1"
                >
                  <div className="relative flex-shrink-0">
                    <img
                      src={primaryCartItem.image}
                      alt={primaryCartItem.restaurant}
                      className="w-10 h-10 rounded-xl object-cover border border-white/15"
                    />
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[#FF4D3D] text-white font-mono text-[9px] font-black flex items-center justify-center">
                      {cartCount}
                    </span>
                  </div>

                  <div className="min-w-0">
                    <div className="text-xs font-extrabold text-[#FAF8F5] truncate">
                      {primaryCartItem.restaurant}
                    </div>
                    <div className="font-mono text-[10px] font-bold text-[#C6FF33] truncate tabular-price">
                      ₹{cartTotal} • Save ₹{totalSaved}
                    </div>
                  </div>
                </Link>

                <div className="flex items-center gap-1.5 flex-shrink-0">
                  <button
                    type="button"
                    onClick={() => router.push('/checkout')}
                    className="px-4 py-2 rounded-xl bg-[#C6FF33] hover:bg-[#b8f028] text-[#230C33] font-extrabold text-xs tracking-tight shadow-lime-glow active:scale-95 transition-all whitespace-nowrap"
                  >
                    Checkout
                  </button>
                  <button
                    type="button"
                    onClick={clearCart}
                    aria-label="Clear cart"
                    className="w-8 h-8 rounded-xl bg-white/[0.06] hover:bg-white/15 text-white/60 hover:text-white flex items-center justify-center transition-colors"
                  >
                    <X size={13} />
                  </button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Slim 4-Tab Bottom Navigation Bar */}
          <nav
            aria-label="Bottom Navigation"
            className="rounded-full bg-[#2F1342]/95 backdrop-blur-xl border border-white/10 px-3 py-1.5 grid grid-cols-4 gap-1 shadow-[0_10px_30px_rgba(0,0,0,0.45)]"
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
