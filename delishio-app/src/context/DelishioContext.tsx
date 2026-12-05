'use client';

import React, { createContext, useContext, useState } from 'react';
import { DishItem, HERO_FEATURED_DISH } from '@/data/marketplaceData';

export interface CartEntry {
  dish: DishItem;
  quantity: number;
  selectedAddonIds: string[];
}

export interface PlacedOrder {
  id: string;
  itemsSummary: string;
  total: number;
  savedVsLegacy: number;
  location: string;
  eta: string;
  placedAt: string;
}

export type ActiveTab = 'home' | 'search' | 'orders' | 'profile';

interface DelishioContextValue {
  location: string;
  setLocation: (loc: string) => void;
  activeTab: ActiveTab;
  setActiveTab: (tab: ActiveTab) => void;
  activeCategory: DishItem['category'] | 'All';
  setActiveCategory: (cat: DishItem['category'] | 'All') => void;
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
  cartTotal: number;
  cartCount: number;
  cartSavings: number;
  orders: PlacedOrder[];
  placeOrderNow: () => PlacedOrder | null;
}

const DelishioContext = createContext<DelishioContextValue | null>(null);

export const DelishioProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [location, setLocation] = useState('Hauz Khas, New Delhi');
  const [activeTab, setActiveTab] = useState<ActiveTab>('home');
  const [activeCategory, setActiveCategory] = useState<DishItem['category'] | 'All'>('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [drawerDish, setDrawerDish] = useState<DishItem | null>(null);
  const [partnerOpen, setPartnerOpen] = useState(false);

  // Pre-seed bag with 1x Smash & Co. ₹189 so the sticky floating bar ("Order Now • ₹189") shines immediately
  const [cart, setCart] = useState<CartEntry[]>([
    {
      dish: HERO_FEATURED_DISH,
      quantity: 1,
      selectedAddonIds: [],
    },
  ]);

  const [orders, setOrders] = useState<PlacedOrder[]>([
    {
      id: 'DL-8841',
      itemsSummary: '1× Double Oklahoma Smash Burger',
      total: 189,
      savedVsLegacy: 68,
      location: 'Hauz Khas, New Delhi',
      eta: 'Delivered in 19 mins',
      placedAt: 'Yesterday • ₹0 Platform Fee',
    },
  ]);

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

  const placeOrderNow = () => {
    if (cart.length === 0) return null;
    const summary = cart
      .map((entry) => `${entry.quantity}× ${entry.dish.name}`)
      .join(', ');
    const newOrder: PlacedOrder = {
      id: `DL-${Math.floor(1000 + Math.random() * 8999)}`,
      itemsSummary: summary,
      total: cartTotal,
      savedVsLegacy: cartSavings,
      location,
      eta: 'Kitchen Fired • ~18 mins',
      placedAt: 'Just now • ₹0 Platform Fee',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setActiveTab('orders');
    return newOrder;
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
        cartTotal,
        cartCount,
        cartSavings,
        orders,
        placeOrderNow,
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
