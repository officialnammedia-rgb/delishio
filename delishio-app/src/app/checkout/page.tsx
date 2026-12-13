'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  ArrowLeft,
  Check,
  CheckCircle2,
  CreditCard,
  MapPin,
  Minus,
  Plus,
  ShieldCheck,
  Smartphone,
  Sparkles,
  Tag,
  TicketPercent,
  Trash2,
  Wallet,
} from 'lucide-react';
import { COUPON_OFFERS, DELHI_LOCATIONS } from '@/data/marketplaceData';
import { PaymentMethod, PlacedOrder, useDelishio } from '@/context/DelishioContext';
import { DelishioWordmark } from '@/components/DelishioWordmark';

export default function CheckoutPage() {
  const router = useRouter();
  const {
    location,
    setLocation,
    cart,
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
    submitOrderNow,
  } = useDelishio();

  const [couponInput, setCouponInput] = useState('');
  const [couponToast, setCouponToast] = useState<string | null>(null);
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState<string | null>(null);
  const [confirmedOrder, setConfirmedOrder] = useState<PlacedOrder | null>(null);

  const handleApplyInput = (e: React.FormEvent) => {
    e.preventDefault();
    const res = applyCoupon(couponInput);
    if (res.ok) {
      setCouponToast(res.message);
      setCouponInput('');
    } else {
      setCouponToast(null);
    }
  };

  const handleQuickApply = (code: string) => {
    const res = applyCoupon(code);
    if (res.ok) {
      setCouponToast(res.message);
    } else {
      setCouponToast(null);
    }
  };

  const handlePlaceOrder = async () => {
    if (placingOrder) return;
    setPlacingOrder(true);
    setOrderError(null);
    const result = await submitOrderNow();
    setPlacingOrder(false);
    if (result.ok && result.order) {
      setConfirmedOrder(result.order);
    } else if (result.error) {
      setOrderError(result.error);
    }
  };

  // Post-Checkout Order Confirmation Screen
  if (confirmedOrder) {
    return (
      <main className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] flex flex-col items-center justify-center px-5 py-8">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          transition={{ type: 'spring', stiffness: 260, damping: 24 }}
          className="w-full max-w-md rounded-[26px] bg-[#2F1342] border border-white/10 p-6 text-center space-y-5 shadow-2xl"
        >
          <div className="w-16 h-16 rounded-full bg-[#C6FF33] text-[#230C33] mx-auto flex items-center justify-center shadow-lime-glow">
            <CheckCircle2 size={34} strokeWidth={2.5} />
          </div>

          <div>
            <span className="font-mono text-[10px] uppercase tracking-widest text-[#C6FF33] font-extrabold">
              ORDER CONFIRMED • #{confirmedOrder.id}
            </span>
            <h1 className="text-2xl font-extrabold tracking-tight mt-1">
              Kitchen Fired Direct!
            </h1>
            <p className="text-xs text-white/65 mt-1">
              Delivering to {confirmedOrder.location} • {confirmedOrder.eta}
            </p>
          </div>

          <div className="rounded-[20px] bg-[#C6FF33] text-[#230C33] p-4 shadow-lime-glow">
            <div className="font-mono text-[10px] font-black uppercase tracking-wider">
              TOTAL SAVED ON THIS ORDER
            </div>
            <div className="font-mono text-3xl font-black tabular-price mt-0.5">
              ₹{confirmedOrder.savedVsLegacy}
            </div>
            <div className="text-[11px] font-bold text-[#230C33]/80 mt-0.5">
              ₹{confirmedOrder.feeAndMarkupSaved} zero fees/markup
              {confirmedOrder.couponDiscount > 0
                ? ` + ₹${confirmedOrder.couponDiscount} (${confirmedOrder.couponCode})`
                : ''}
            </div>
          </div>

          <div className="rounded-[18px] bg-[#230C33] border border-white/[0.08] p-3.5 text-left font-mono text-xs space-y-1.5">
            <div className="text-white/85 font-sans font-semibold text-xs">
              {confirmedOrder.itemsSummary}
            </div>
            <div className="flex items-center justify-between text-white/60 pt-1.5 border-t border-white/10">
              <span>{confirmedOrder.paymentMethod}</span>
              <span className="text-[#FF4D3D] font-black text-sm tabular-price">
                Paid ₹{confirmedOrder.total}
              </span>
            </div>
          </div>

          <div className="flex gap-2.5">
            <button
              type="button"
              onClick={() => router.push(`/orders/${confirmedOrder.id}`)}
              className="flex-1 py-3.5 rounded-full bg-[#FF4D3D] text-white font-extrabold text-sm shadow-coral-glow active:scale-95 transition-transform"
            >
              Track Live Order
            </button>
            <button
              type="button"
              onClick={() => router.push('/marketplace')}
              className="px-5 py-3.5 rounded-full bg-[#230C33] border border-white/15 text-[#FAF8F5] font-extrabold text-sm active:scale-95 transition-transform"
            >
              Home
            </button>
          </div>
        </motion.div>
      </main>
    );
  }

  return (
    <div className="min-h-[100dvh] bg-[#230C33] text-[#FAF8F5] pb-32">
      {/* Sticky Minimal Top Header */}
      <header className="sticky top-0 z-30 bg-[#230C33]/92 backdrop-blur-xl border-b border-white/[0.06] px-4 py-3">
        <div className="max-w-md md:max-w-xl mx-auto flex items-center justify-between gap-2">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => router.back()}
              aria-label="Go back"
              className="w-9 h-9 rounded-full bg-[#2F1342] border border-white/[0.08] flex items-center justify-center hover:border-[#FF4D3D] active:scale-95 transition-all"
            >
              <ArrowLeft size={16} />
            </button>
            <div>
              <h1 className="text-base font-extrabold tracking-tight leading-none">Checkout</h1>
              <span className="font-mono text-[10px] text-white/55">
                {cartCount} {cartCount === 1 ? 'dish' : 'dishes'} • Exact Dine-In Prices
              </span>
            </div>
          </div>

          <Link href="/marketplace" aria-label="Delishio home">
            <DelishioWordmark variant="light" className="h-5 w-auto" />
          </Link>
        </div>
      </header>

      <main className="max-w-md md:max-w-xl mx-auto px-4 pt-4 space-y-4">
        {cart.length === 0 ? (
          <div className="rounded-[24px] bg-[#2F1342] border border-white/[0.08] p-8 text-center space-y-4">
            <div className="w-12 h-12 rounded-2xl bg-[#230C33] text-[#FF4D3D] mx-auto flex items-center justify-center">
              <Tag size={22} />
            </div>
            <div>
              <h2 className="text-lg font-extrabold">Your bag is empty</h2>
              <p className="text-xs text-white/60 mt-1">
                Pick a kitchen on delishio and pay zero platform fee.
              </p>
            </div>
            <Link
              href="/marketplace"
              className="inline-flex items-center justify-center px-6 py-3 rounded-full bg-[#FF4D3D] text-white font-extrabold text-sm shadow-coral-glow"
            >
              Explore Kitchens
            </Link>
          </div>
        ) : (
          <>
            {/* 1. Glowing Live Savings Hero Banner */}
            <section className="rounded-[22px] bg-[#C6FF33] text-[#230C33] px-4 py-3.5 shadow-lime-glow flex items-center justify-between gap-3">
              <div>
                <div className="font-mono text-[10px] font-black uppercase tracking-wider flex items-center gap-1">
                  <Sparkles size={12} /> Total Savings Unlocked
                </div>
                <div className="font-mono text-2xl font-black tabular-price leading-tight mt-0.5">
                  Saving ₹{totalSaved}
                </div>
                <div className="text-[11px] font-bold text-[#230C33]/80">
                  ₹{cartSavings} fees/markup avoided
                  {couponDiscount > 0 ? ` + ₹${couponDiscount} coupon` : ' vs legacy apps'}
                </div>
              </div>
              <div className="w-10 h-10 rounded-full bg-[#230C33] text-[#C6FF33] flex items-center justify-center flex-shrink-0">
                <ShieldCheck size={20} />
              </div>
            </section>

            {/* 2. Delivery Location & Instructions */}
            <section className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-extrabold">
                  <MapPin size={14} className="text-[#FF4D3D]" />
                  <span>Delivering to</span>
                </div>
                <select
                  aria-label="Select delivery area"
                  value={location}
                  onChange={(e) => setLocation(e.target.value)}
                  className="bg-[#230C33] border border-white/10 rounded-full px-3 py-1 text-[11px] font-semibold text-[#FAF8F5] focus:outline-none focus:border-[#FF4D3D]"
                >
                  {DELHI_LOCATIONS.map((loc) => (
                    <option key={loc.id} value={loc.id}>
                      {loc.id} ({loc.eta})
                    </option>
                  ))}
                </select>
              </div>

              <input
                type="text"
                value={deliveryInstruction}
                onChange={(e) => setDeliveryInstruction(e.target.value)}
                placeholder="Delivery instructions (e.g. Ring bell once, Leave at door)"
                className="w-full px-3.5 py-2.5 rounded-xl bg-[#230C33] border border-white/[0.08] text-xs text-[#FAF8F5] placeholder:text-white/40 focus:outline-none focus:border-[#FF4D3D]"
              />
            </section>

            {/* 3. Bag Items with Live Quantity Steppers */}
            <section className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-mono uppercase tracking-wider text-white/60 font-bold">
                  YOUR ITEMS
                </h2>
                <button
                  type="button"
                  onClick={clearCart}
                  className="inline-flex items-center gap-1 text-[11px] font-mono text-white/50 hover:text-[#FF4D3D]"
                >
                  <Trash2 size={11} /> Clear
                </button>
              </div>

              <div className="space-y-3">
                {cart.map((entry) => {
                  const addonsPrice = entry.selectedAddonIds.reduce((sum, id) => {
                    const addon = entry.dish.addons.find((a) => a.id === id);
                    return sum + (addon ? addon.price : 0);
                  }, 0);
                  const lineTotal = (entry.dish.price + addonsPrice) * entry.quantity;

                  return (
                    <div
                      key={entry.dish.id}
                      className="flex items-center gap-3 pb-3 border-b border-white/[0.06] last:border-b-0 last:pb-0"
                    >
                      <img
                        src={entry.dish.image}
                        alt={entry.dish.name}
                        className="w-14 h-14 rounded-xl object-cover flex-shrink-0"
                      />
                      <div className="flex-1 min-w-0">
                        <div className="text-xs font-extrabold text-[#FAF8F5] truncate">
                          {entry.dish.name}
                        </div>
                        <div className="text-[10px] text-white/55 truncate">
                          {entry.dish.restaurant}
                          {entry.selectedAddonIds.length > 0
                            ? ` • +${entry.selectedAddonIds.length} add-on(s)`
                            : ''}
                        </div>
                        <div className="font-mono text-xs font-black text-[#FAF8F5] mt-1 tabular-price">
                          ₹{lineTotal}
                          <span className="text-[10px] text-white/40 line-through ml-1.5">
                            ₹{lineTotal + entry.dish.legacyExtra * entry.quantity}
                          </span>
                        </div>
                      </div>

                      <div className="inline-flex items-center gap-1.5 px-2 py-1 rounded-full bg-[#230C33] border border-white/10">
                        <button
                          type="button"
                          onClick={() => updateCartItemQty(entry.dish.id, -1)}
                          aria-label={`Decrease ${entry.dish.name}`}
                          className="w-6 h-6 rounded-full bg-white/10 flex items-center justify-center active:scale-90"
                        >
                          <Minus size={11} />
                        </button>
                        <span className="font-mono text-xs font-black w-4 text-center tabular-price">
                          {entry.quantity}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateCartItemQty(entry.dish.id, 1)}
                          aria-label={`Increase ${entry.dish.name}`}
                          className="w-6 h-6 rounded-full bg-[#FF4D3D] flex items-center justify-center active:scale-90"
                        >
                          <Plus size={11} />
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>

              <Link
                href={`/restaurant/${cart[0]?.dish.restaurantId ?? 'smash-co'}`}
                className="inline-flex items-center gap-1 text-[11px] font-bold text-[#FF4D3D] hover:underline"
              >
                + Add more items from {cart[0]?.dish.restaurant}
              </Link>
            </section>

            {/* 4. Discount Coupon Code Section */}
            <section className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2 text-xs font-extrabold">
                  <TicketPercent size={15} className="text-[#C6FF33]" />
                  <span>Coupons &amp; Extra Discounts</span>
                </div>
                {appliedCoupon && couponDiscount > 0 && (
                  <span className="font-mono text-[10px] font-black text-[#C6FF33]">
                    -₹{couponDiscount} APPLIED
                  </span>
                )}
              </div>

              {/* Manual Coupon Input */}
              <form onSubmit={handleApplyInput} className="flex gap-2">
                <input
                  type="text"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder="Enter code (e.g. ZEROFEES, DELISHIO50)"
                  className="flex-1 px-3.5 py-2.5 rounded-xl bg-[#230C33] border border-white/[0.08] font-mono text-xs uppercase text-[#FAF8F5] placeholder:normal-case placeholder:font-sans placeholder:text-white/40 focus:outline-none focus:border-[#C6FF33]"
                />
                <button
                  type="submit"
                  className="px-4 py-2.5 rounded-xl bg-[#FF4D3D] text-white font-mono text-xs font-black active:scale-95 transition-transform"
                >
                  APPLY
                </button>
              </form>

              {couponError && (
                <div className="text-[11px] font-medium text-[#FF4D3D]">{couponError}</div>
              )}
              {couponToast && !couponError && (
                <div className="text-[11px] font-semibold text-[#C6FF33]">{couponToast}</div>
              )}

              {appliedCoupon && (
                <div className="rounded-xl bg-[#230C33] border border-[#C6FF33]/50 px-3 py-2 flex items-center justify-between text-xs">
                  <div>
                    <span className="font-mono font-black text-[#C6FF33]">
                      {appliedCoupon.code}
                    </span>{' '}
                    <span className="text-white/75">
                      {couponDiscount > 0
                        ? `saves you extra ₹${couponDiscount}`
                        : `(needs ₹${appliedCoupon.minOrder} min order)`}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={removeCoupon}
                    className="font-mono text-[10px] font-bold text-[#FF4D3D]"
                  >
                    REMOVE
                  </button>
                </div>
              )}

              {/* Quick Tap Available Coupons */}
              <div className="flex gap-2 overflow-x-auto no-scrollbar pt-0.5">
                {COUPON_OFFERS.map((offer) => {
                  const isApplied = appliedCoupon?.code === offer.code;
                  const unlocked = cartTotal >= offer.minOrder;
                  return (
                    <button
                      key={offer.code}
                      type="button"
                      onClick={() => handleQuickApply(offer.code)}
                      className={`flex-shrink-0 rounded-2xl px-3 py-2 text-left border transition-all min-w-[156px] ${
                        isApplied
                          ? 'bg-[#230C33] border-[#C6FF33] shadow-[0_0_12px_rgba(198,255,51,0.2)]'
                          : 'bg-[#230C33]/65 border-white/[0.08] hover:border-white/25'
                      }`}
                    >
                      <div className="flex items-center justify-between gap-2">
                        <span className="font-mono text-[11px] font-black text-[#C6FF33]">
                          {offer.code}
                        </span>
                        {isApplied && <Check size={12} className="text-[#C6FF33]" />}
                      </div>
                      <div className="text-[11px] font-bold text-[#FAF8F5] mt-0.5">
                        {offer.title}
                      </div>
                      <div className="font-mono text-[9px] text-white/50 mt-0.5">
                        {unlocked
                          ? 'Eligible • Tap to apply'
                          : `Add ₹${offer.minOrder - cartTotal} more`}
                      </div>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 5. Payment Method Picker */}
            <section className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-2.5">
              <h2 className="text-xs font-mono uppercase tracking-wider text-white/60 font-bold">
                PAYMENT METHOD
              </h2>
              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { id: 'upi', label: 'UPI / GPay', icon: Smartphone },
                    { id: 'card', label: 'Card', icon: CreditCard },
                    { id: 'cod', label: 'Cash', icon: Wallet },
                  ] as { id: PaymentMethod; label: string; icon: React.ComponentType<{ size?: number }> }[]
                ).map((method) => {
                  const Icon = method.icon;
                  const active = paymentMethod === method.id;
                  return (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`py-2.5 px-2 rounded-2xl border flex flex-col items-center gap-1 text-[11px] font-bold transition-all ${
                        active
                          ? 'bg-[#230C33] border-[#FF4D3D] text-[#FAF8F5]'
                          : 'bg-[#230C33]/50 border-white/[0.08] text-white/60'
                      }`}
                    >
                      <Icon size={15} />
                      <span>{method.label}</span>
                    </button>
                  );
                })}
              </div>
            </section>

            {/* 6. Transparent Itemized Receipt */}
            <section className="rounded-[22px] bg-[#2F1342] border border-white/[0.08] p-4 space-y-2.5 font-mono text-xs">
              <div className="text-[10px] uppercase tracking-widest text-white/55 font-bold pb-2 border-b border-dashed border-white/15">
                TRANSPARENT BILL RECEIPT
              </div>

              <div className="flex items-center justify-between text-white/85">
                <span>Item Total (Exact Menu Price)</span>
                <span className="font-bold tabular-price">₹{cartTotal}</span>
              </div>

              {couponDiscount > 0 && appliedCoupon && (
                <div className="flex items-center justify-between text-[#C6FF33]">
                  <span>Coupon ({appliedCoupon.code})</span>
                  <span className="font-extrabold tabular-price">-₹{couponDiscount}</span>
                </div>
              )}

              <div className="flex items-center justify-between">
                <span className="text-white/80">Platform Fee</span>
                <span className="flex items-center gap-2">
                  <span className="text-white/35 line-through tabular-price">₹15</span>
                  <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-black tabular-price">
                    ₹0
                  </span>
                </span>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-white/80">Packaging &amp; Surge Fee</span>
                <span className="flex items-center gap-2">
                  <span className="text-white/35 line-through tabular-price">₹35</span>
                  <span className="font-extrabold text-[#C6FF33] tabular-price">₹0</span>
                </span>
              </div>

              <div className="pt-2.5 border-t border-dashed border-white/15 flex items-center justify-between text-sm font-black text-[#FAF8F5]">
                <span>To Pay</span>
                <span className="text-lg text-[#FF4D3D] tabular-price">₹{finalPayable}</span>
              </div>
            </section>
          </>
        )}
      </main>

      {/* Fixed Place Order CTA */}
      {cart.length > 0 && (
        <div className="fixed bottom-0 left-0 right-0 z-40 px-4 pb-[calc(1rem+env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-[#230C33] via-[#230C33]/90 to-transparent">
          <div className="max-w-md mx-auto space-y-1.5">
            {orderError && (
              <div className="text-center font-mono text-[11px] font-bold text-[#FF4D3D]">
                {orderError}
              </div>
            )}
            <motion.button
              whileTap={{ scale: 0.97 }}
              disabled={placingOrder}
              type="button"
              onClick={handlePlaceOrder}
              className="w-full py-4 px-5 rounded-full bg-[#FF4D3D] hover:bg-[#ea4233] disabled:opacity-65 text-white font-extrabold text-sm tracking-tight flex items-center justify-between shadow-coral-glow transition-all"
            >
              <span className="font-mono tabular-price">
                {placingOrder ? 'Confirming Direct...' : `Place Order • ₹${finalPayable}`}
              </span>
              <span className="px-2.5 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black tabular-price">
                Saved ₹{totalSaved}
              </span>
            </motion.button>
          </div>
        </div>
      )}
    </div>
  );
}
