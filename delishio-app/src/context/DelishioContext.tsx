'use client';

import React, { createContext, useContext, useEffect, useRef, useState } from 'react';
import {
  COUPON_OFFERS,
  CouponOffer,
  DishItem,
  HERO_FEATURED_DISH,
  HomeCategoryTab,
} from '@/data/marketplaceData';

export interface CartEntry {
  dish: DishItem;
  quantity: number;
  selectedAddonIds: string[];
}

export interface CustomerProfile {
  name: string;
  phone: string;
  email: string;
}

export interface PlacedOrder {
  id: string;
  restaurantId: string;
  restaurantName: string;
  image: string;
  itemsSummary: string;
  entries?: CartEntry[];
  subtotal: number;
  couponCode?: string;
  couponDiscount: number;
  total: number;
  feeAndMarkupSaved: number;
  savedVsLegacy: number;
  location: string;
  paymentMethod: string;
  eta: string;
  placedAt: string;
  isLive?: boolean;
}

export type ActiveTab = 'home' | 'search' | 'orders' | 'profile';
export type PaymentMethod = 'upi' | 'card' | 'cod';
export type DeliveryFilterMode = 'min100' | 'fast';

const STORAGE_KEY = 'delishio_mvp_state_v1';

interface PersistedState {
  location?: string;
  deliveryInstruction?: string;
  paymentMethod?: PaymentMethod;
  favorites?: string[];
  cart?: CartEntry[];
  orders?: PlacedOrder[];
  profile?: CustomerProfile;
}

interface DelishioContextValue {
  location: string;
  setLocation: (loc: string) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  activeCategory: HomeCategoryTab;
  setActiveCategory: (cat: HomeCategoryTab) => void;
  vegOnly: boolean;
  toggleVegOnly: () => void;
  deliveryFilter: DeliveryFilterMode;
  setDeliveryFilter: (mode: DeliveryFilterMode) => void;
  favorites: string[];
  toggleFavorite: (id: string) => void;
  searchQuery: string;
  setSearchQuery: (q: string) => void;
  drawerDish: DishItem | null;
  openDishDrawer: (dish: DishItem) => void;
  closeDishDrawer: () => void;
  partnerOpen: boolean;
  openPartnerModal: () => void;
  closePartnerModal: () => void;
  cart: CartEntry[];
  addOrUpdateCart: (dish: DishItem, quantity: number, selectedAddonIds: string[]) => void;
  updateCartItemQty: (dishId: string, delta: number) => void;
  clearCart: () => void;
  cartTotal: number;
  cartCount: number;
  cartSavings: number;
  appliedCoupon: CouponOffer | null;
  couponError: string | null;
  applyCoupon: (rawCode: string) => { ok: boolean; message: string };
  removeCoupon: () => void;
  couponDiscount: number;
  finalPayable: number;
  totalSaved: number;
  deliveryInstruction: string;
  setDeliveryInstruction: (note: string) => void;
  paymentMethod: PaymentMethod;
  setPaymentMethod: (method: PaymentMethod) => void;
  profile: CustomerProfile;
  updateProfile: (next: Partial<CustomerProfile>) => void;
  orders: PlacedOrder[];
  submitOrderNow: () => Promise<{ ok: boolean; order?: PlacedOrder; error?: string }>;
  reorderOrder: (orderId: string) => void;
}

const DEFAULT_ORDERS: PlacedOrder[] = [
  {
    id: 'DL-8841',
    restaurantId: 'smash-co',
    restaurantName: 'Smash & Co.',
    image: '/images/smash-burger-hero.jpg',
    itemsSummary: '1× Double Oklahoma Smash Burger',
    entries: [
      {
        dish: HERO_FEATURED_DISH,
        quantity: 1,
        selectedAddonIds: [],
      },
    ],
    subtotal: 189,
    couponCode: 'ZEROFEES',
    couponDiscount: 30,
    total: 159,
    feeAndMarkupSaved: 68,
    savedVsLegacy: 98,
    location: 'Hauz Khas, New Delhi',
    paymentMethod: 'UPI • Instant',
    eta: 'Delivered in 19 mins',
    placedAt: 'Yesterday • ₹0 Platform Fee',
    isLive: false,
  },
];

const DEFAULT_PROFILE: CustomerProfile = {
  name: 'Naman Kumar',
  phone: '+91 - 8810541185',
  email: 'official.nammedia1@gmail.com',
};

const DelishioContext = createContext<DelishioContextValue | null>(null);

export const DelishioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState('Hauz Khas, New Delhi');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [activeCategory, setActiveCategory] = useState<HomeCategoryTab>('All');
  const [vegOnly, setVegOnly] = useState(false);
  const [deliveryFilter, setDeliveryFilter] = useState<DeliveryFilterMode>('min100');
  const [favorites, setFavorites] = useState<string[]>(['smash-co']);
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerDish, setDrawerDish] = useState<DishItem | null>(null);
  const [partnerOpen, setPartnerOpen] = useState(false);
  const [appliedCoupon, setAppliedCoupon] = useState<CouponOffer | null>(null);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [deliveryInstruction, setDeliveryInstruction] = useState('Ring bell once & hand over');
  const [paymentMethod, setPaymentMethod] = useState<PaymentMethod>('upi');
  const [profile, setProfile] = useState<CustomerProfile>(DEFAULT_PROFILE);

  // Pre-seed bag on brand-new sessions so checkout flow works out-of-box
  const [cart, setCart] = useState<CartEntry[]>([
    {
      dish: HERO_FEATURED_DISH,
      quantity: 1,
      selectedAddonIds: [],
    },
  ]);

  const [orders, setOrders] = useState<PlacedOrder[]>(DEFAULT_ORDERS);
  const hydratedRef = useRef(false);

  // Load persisted client state safely after mount (prevents SSR hydration mismatch)
  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as PersistedState;
        if (parsed.location) setLocation(parsed.location);
        if (parsed.deliveryInstruction) setDeliveryInstruction(parsed.deliveryInstruction);
        if (parsed.paymentMethod) setPaymentMethod(parsed.paymentMethod);
        if (Array.isArray(parsed.favorites)) setFavorites(parsed.favorites);
        if (Array.isArray(parsed.cart)) setCart(parsed.cart);
        if (Array.isArray(parsed.orders) && parsed.orders.length > 0) setOrders(parsed.orders);
        if (parsed.profile) setProfile((prev) => ({ ...prev, ...parsed.profile }));
      }
    } catch {
      // Ignore corrupt localStorage payloads gracefully
    } finally {
      hydratedRef.current = true;
    }
  }, []);

  // Persist meaningful user state whenever updated
  useEffect(() => {
    if (!hydratedRef.current) return;
    try {
      const payload: PersistedState = {
        location,
        deliveryInstruction,
        paymentMethod,
        favorites,
        cart,
        orders,
        profile,
      };
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(payload));
    } catch {
      // Ignore quota / private-browsing storage restrictions
    }
  }, [location, deliveryInstruction, paymentMethod, favorites, cart, orders, profile]);

  const toggleVegOnly = () => setVegOnly((prev) => !prev);
  const toggleFavorite = (id: string) => {
    setFavorites((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };
  const updateProfile = (next: Partial<CustomerProfile>) => {
    setProfile((prev) => ({ ...prev, ...next }));
  };

  const openDishDrawer = (dish: DishItem) => setDrawerDish(dish);
  const closeDishDrawer = () => setDrawerDish(null);
  const openPartnerModal = () => setPartnerOpen(true);
  const closePartnerModal = () => setPartnerOpen(false);

  const addOrUpdateCart = (dish: DishItem, quantity: number, selectedAddonIds: string[]) => {
    setCart((prev) => {
      const idx = prev.findIndex((item) => item.dish.id === dish.id);
      if (quantity <= 0) {
        return prev.filter((item) => item.dish.id !== dish.id);
      }
      if (idx >= 0) {
        const next = [...prev];
        next[idx] = { dish, quantity, selectedAddonIds };
        return next;
      }
      return [...prev, { dish, quantity, selectedAddonIds }];
    });
  };

  const updateCartItemQty = (dishId: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.dish.id === dishId ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const clearCart = () => {
    setCart([]);
    setAppliedCoupon(null);
    setCouponError(null);
  };

  const cartTotal = cart.reduce((sum, entry) => {
    const addonsSum = entry.selectedAddonIds.reduce((aSum, addonId) => {
      const found = entry.dish.addons.find((a) => a.id === addonId);
      return aSum + (found ? found.price : 0);
    }, 0);
    return sum + (entry.dish.price + addonsSum) * entry.quantity;
  }, 0);

  const cartCount = cart.reduce((sum, entry) => sum + entry.quantity, 0);

  const cartSavings = cart.reduce(
    (sum, entry) => sum + entry.dish.legacyExtra * entry.quantity,
    0
  );

  const isCouponEligible = Boolean(appliedCoupon && cartTotal >= appliedCoupon.minOrder);

  const couponDiscount =
    appliedCoupon && isCouponEligible
      ? appliedCoupon.type === 'flat'
        ? Math.min(appliedCoupon.value, cartTotal)
        : Math.min(
            Math.round((cartTotal * appliedCoupon.value) / 100),
            appliedCoupon.maxDiscount ?? 80
          )
      : 0;

  const finalPayable = Math.max(0, cartTotal - couponDiscount);
  const totalSaved = cartSavings + couponDiscount;

  const applyCoupon = (rawCode: string): { ok: boolean; message: string } => {
    const normalized = rawCode.trim().toUpperCase();
    if (!normalized) {
      setCouponError('Enter a valid coupon code.');
      return { ok: false, message: 'Enter a valid coupon code.' };
    }
    const found = COUPON_OFFERS.find((c) => c.code === normalized);
    if (!found) {
      const msg = `"${normalized}" is invalid. Try ZEROFEES, DELISHIO50, or BENTO20.`;
      setCouponError(msg);
      return { ok: false, message: msg };
    }
    if (cartTotal < found.minOrder) {
      const msg = `Add ₹${found.minOrder - cartTotal} more to unlock ${found.code} (min ₹${found.minOrder}).`;
      setCouponError(msg);
      return { ok: false, message: msg };
    }
    setAppliedCoupon(found);
    setCouponError(null);
    return { ok: true, message: `${found.code} applied!` };
  };

  const removeCoupon = () => {
    setAppliedCoupon(null);
    setCouponError(null);
  };

  const submitOrderNow = async (): Promise<{ ok: boolean; order?: PlacedOrder; error?: string }> => {
    if (cart.length === 0) {
      return { ok: false, error: 'Your cart is empty.' };
    }

    const summary = cart
      .map((entry) => `${entry.quantity}× ${entry.dish.name}`)
      .join(', ');
    const methodLabel =
      paymentMethod === 'upi'
        ? 'UPI • Instant'
        : paymentMethod === 'card'
          ? 'Card • Zero Surcharge'
          : 'Pay on Delivery';

    let canonicalOrderId = `DL-${Math.floor(1000 + Math.random() * 8999)}`;
    let canonicalTotal = finalPayable;
    let canonicalSaved = totalSaved;
    let canonicalFeeSaved = cartSavings;
    let canonicalDiscount = couponDiscount;
    let canonicalCoupon = couponDiscount > 0 ? appliedCoupon?.code : undefined;

    try {
      const res = await fetch('/api/orders', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          items: cart.map((entry) => ({
            dishId: entry.dish.id,
            quantity: entry.quantity,
            selectedAddonIds: entry.selectedAddonIds,
          })),
          couponCode: canonicalCoupon,
          location,
          paymentMethod: methodLabel,
          deliveryInstruction,
        }),
      });

      if (res.ok) {
        const data = (await res.json()) as {
          ok: boolean;
          orderId: string;
          receipt: {
            couponCode?: string;
            couponDiscount: number;
            totalPayable: number;
            feeAndMarkupSaved: number;
            totalSaved: number;
          };
        };
        if (data.ok && data.orderId && data.receipt) {
          canonicalOrderId = data.orderId;
          canonicalTotal = data.receipt.totalPayable;
          canonicalSaved = data.receipt.totalSaved;
          canonicalFeeSaved = data.receipt.feeAndMarkupSaved;
          canonicalDiscount = data.receipt.couponDiscount;
          canonicalCoupon = data.receipt.couponCode;
        }
      }
    } catch {
      // Allow graceful PWA offline ordering fallback with client-verified pricing
    }

    const firstDish = cart[0].dish;
    const newOrder: PlacedOrder = {
      id: canonicalOrderId,
      restaurantId: firstDish.restaurantId,
      restaurantName: firstDish.restaurant,
      image: firstDish.image,
      itemsSummary: summary,
      entries: [...cart],
      subtotal: cartTotal,
      couponCode: canonicalCoupon,
      couponDiscount: canonicalDiscount,
      total: canonicalTotal,
      feeAndMarkupSaved: canonicalFeeSaved,
      savedVsLegacy: canonicalSaved,
      location,
      paymentMethod: methodLabel,
      eta: 'Arriving in ~18 mins',
      placedAt: 'Just now • ₹0 Platform Fee',
      isLive: true,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setAppliedCoupon(null);
    setCouponError(null);
    setActiveTab('orders');
    return { ok: true, order: newOrder };
  };

  const reorderOrder = (orderId: string) => {
    const target = orders.find((o) => o.id === orderId);
    if (target?.entries && target.entries.length > 0) {
      setCart(target.entries);
    } else {
      setCart([
        {
          dish: HERO_FEATURED_DISH,
          quantity: 1,
          selectedAddonIds: [],
        },
      ]);
    }
  };

  return (
    <DelishioContext.Provider
      value={{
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
        drawerDish,
        openDishDrawer,
        closeDishDrawer,
        partnerOpen,
        openPartnerModal,
        closePartnerModal,
        cart,
        addOrUpdateCart,
        updateCartItemQty,
        clearCart,
        cartTotal,
        cartCount,
        cartSavings,
        appliedCoupon,
        couponError,
        applyCoupon,
        removeCoupon,
        couponDiscount,
        finalPayable,
        totalSaved,
        deliveryInstruction,
        setDeliveryInstruction,
        paymentMethod,
        setPaymentMethod,
        profile,
        updateProfile,
        orders,
        submitOrderNow,
        reorderOrder,
      }}
    >
      {children}
    </DelishioContext.Provider>
  );
};

export function useDelishio() {
  const ctx = useContext(DelishioContext);
  if (!ctx) throw new Error('useDelishio must be used inside DelishioProvider');
  return ctx;
}
