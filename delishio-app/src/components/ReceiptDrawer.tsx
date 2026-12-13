'use client';

import React, { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Minus, Plus, Check, ShoppingBag, ArrowRight, Clock } from 'lucide-react';
import { useDelishio } from '@/context/DelishioContext';

export const ReceiptDrawer: React.FC = () => {
  const router = useRouter();
  const { drawerDish, closeDishDrawer, cart, addOrUpdateCart } = useDelishio();
  const [quantity, setQuantity] = useState(1);
  const [selectedAddons, setSelectedAddons] = useState<string[]>([]);

  useEffect(() => {
    if (!drawerDish) return;
    const existing = cart.find((item) => item.dish.id === drawerDish.id);
    setQuantity(existing ? existing.quantity : 1);
    setSelectedAddons(existing ? existing.selectedAddonIds : []);
  }, [drawerDish, cart]);

  useEffect(() => {
    if (!drawerDish) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeDishDrawer();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [drawerDish, closeDishDrawer]);

  const toggleAddon = (id: string) => {
    setSelectedAddons((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  if (!drawerDish) return null;

  const addonsUnitPrice = selectedAddons.reduce((sum, id) => {
    const found = drawerDish.addons.find((a) => a.id === id);
    return sum + (found ? found.price : 0);
  }, 0);

  const itemTotal = (drawerDish.price + addonsUnitPrice) * quantity;

  const handleProceedToCart = () => {
    addOrUpdateCart(drawerDish, quantity, selectedAddons);
    closeDishDrawer();
    window.dispatchEvent(new CustomEvent('delishio:navigate', { detail: '/checkout' }));
    router.push('/checkout');
  };

  return (
    <AnimatePresence>
      <div
        role="dialog"
        aria-modal="true"
        aria-label={`${drawerDish.name} dish selector`}
        className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-[#12041C]/80 backdrop-blur-md"
        onClick={(e) => {
          if (e.target === e.currentTarget) closeDishDrawer();
        }}
      >
        <motion.div
          initial={{ y: '100%', opacity: 0.6 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: '100%', opacity: 0 }}
          transition={{ type: 'spring', stiffness: 320, damping: 32 }}
          className="w-full max-w-md max-h-[88dvh] flex flex-col overflow-hidden bg-[#2F1342] text-[#FAF8F5] border-t sm:border border-white/10 rounded-t-[28px] sm:rounded-[26px] shadow-[0_-20px_60px_rgba(0,0,0,0.6)]"
        >
          {/* Top Visual Hero Banner */}
          <div className="relative h-48 sm:h-52 flex-shrink-0 overflow-hidden">
            <img
              src={drawerDish.image}
              alt={drawerDish.name}
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#2F1342] via-[#2F1342]/30 to-transparent" />

            <button
              type="button"
              onClick={closeDishDrawer}
              aria-label="Close dish selector"
              className="absolute top-4 right-4 w-9 h-9 rounded-full bg-[#230C33]/85 backdrop-blur-md border border-white/15 flex items-center justify-center text-[#FAF8F5] hover:bg-[#FF4D3D] transition-colors"
            >
              <X size={16} />
            </button>

            <div className="absolute bottom-3 left-5 right-5 flex items-end justify-between gap-3">
              <div>
                <h3 className="text-xl font-extrabold tracking-tight leading-tight text-[#FAF8F5]">
                  {drawerDish.name}
                </h3>
                <div className="flex items-center gap-2 text-xs text-white/75 mt-1">
                  <span className="font-semibold text-white/90">{drawerDish.restaurant}</span>
                  <span>•</span>
                  <span className="inline-flex items-center gap-1">
                    <Clock size={11} className="text-[#FF4D3D]" /> {drawerDish.prepTime}
                  </span>
                </div>
              </div>
              <div className="font-mono text-xl font-black text-[#FAF8F5] tabular-price flex-shrink-0">
                ₹{drawerDish.price}
              </div>
            </div>
          </div>

          {/* Minimalist Clutter-Free Body (Description + Add-ons Only) */}
          <div className="flex-1 min-h-0 overflow-y-auto no-scrollbar px-5 py-4 space-y-4">
            <p className="text-xs sm:text-sm text-white/75 leading-relaxed">
              {drawerDish.description}
            </p>

            {drawerDish.addons.length > 0 && (
              <div>
                <div className="text-[11px] font-mono uppercase tracking-wider text-white/55 font-bold mb-2">
                  Add Extras
                </div>
                <div className="space-y-2">
                  {drawerDish.addons.map((addon) => {
                    const active = selectedAddons.includes(addon.id);
                    return (
                      <button
                        key={addon.id}
                        type="button"
                        onClick={() => toggleAddon(addon.id)}
                        className={`w-full px-3.5 py-3 rounded-2xl border flex items-center justify-between text-xs transition-all ${
                          active
                            ? 'bg-[#230C33] border-[#FF4D3D] text-[#FAF8F5]'
                            : 'bg-[#230C33]/55 border-white/[0.08] text-white/80 hover:border-white/20'
                        }`}
                      >
                        <span className="flex items-center gap-2.5 font-semibold">
                          <span
                            className={`w-4 h-4 rounded-md flex items-center justify-center border ${
                              active
                                ? 'bg-[#FF4D3D] border-[#FF4D3D] text-white'
                                : 'border-white/25'
                            }`}
                          >
                            {active && <Check size={11} strokeWidth={3} />}
                          </span>
                          {addon.label}
                        </span>
                        <span className="font-mono font-bold text-white/90 tabular-price">
                          +₹{addon.price}
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>
            )}
          </div>

          {/* Clutter-Free Sticky Action Bar: Quantity + Direct Go to Cart */}
          <div className="flex-shrink-0 px-5 pt-3.5 pb-[calc(1rem+env(safe-area-inset-bottom))] border-t border-white/[0.08] bg-[#230C33]/95 backdrop-blur-lg flex items-center gap-3">
            {/* Compact Quantity Stepper */}
            <div className="h-12 inline-flex items-center gap-2.5 px-2 rounded-full bg-[#2F1342] border border-white/10 flex-shrink-0">
              <button
                type="button"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                aria-label="Decrease quantity"
                className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center text-[#FAF8F5] active:scale-90 transition-transform"
              >
                <Minus size={14} />
              </button>
              <span className="w-5 text-center font-mono text-sm font-black tabular-price">
                {quantity}
              </span>
              <button
                type="button"
                onClick={() => setQuantity((q) => q + 1)}
                aria-label="Increase quantity"
                className="w-8 h-8 rounded-full bg-[#FF4D3D] text-white flex items-center justify-center active:scale-90 transition-transform"
              >
                <Plus size={14} />
              </button>
            </div>

            {/* Single Primary CTA -> Adds Item & Opens Cart/Checkout with Full Receipt */}
            <button
              type="button"
              onClick={handleProceedToCart}
              className="flex-1 h-12 px-4 rounded-full bg-[#FF4D3D] hover:bg-[#e84233] text-white font-extrabold text-sm tracking-tight flex items-center justify-center gap-2 shadow-coral-glow active:scale-95 transition-all whitespace-nowrap"
            >
              <ShoppingBag size={15} />
              <span className="font-mono tabular-price">Add • ₹{itemTotal}</span>
              <ArrowRight size={15} />
            </button>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
};
