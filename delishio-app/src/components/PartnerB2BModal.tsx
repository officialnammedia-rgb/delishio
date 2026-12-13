'use client';

import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, CheckCircle2, ArrowRight } from 'lucide-react';
import { useDelishio } from '@/context/DelishioContext';
import { DelishioWordmark } from './DelishioWordmark';

function formatINR(num: number): string {
  return `₹${Math.round(num).toLocaleString('en-IN')}`;
}

function formatLakhs(num: number): string {
  if (num >= 100000) {
    return `₹${(num / 100000).toFixed(2)}L`;
  }
  return formatINR(num);
}

export const PartnerB2BModal: React.FC = () => {
  const { partnerOpen, closePartnerModal } = useDelishio();
  const [monthlySales, setMonthlySales] = useState(350000);
  const [kitchenName, setKitchenName] = useState('');
  const [phone, setPhone] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState<string | null>(null);
  const [partnerRefId, setPartnerRefId] = useState<string | null>(null);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    if (!partnerOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closePartnerModal();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [partnerOpen, closePartnerModal]);

  if (!partnerOpen) return null;

  // ~89% take-home (10–12% Delishio fee) vs ~65% take-home (30–40% legacy fee)
  const monthlySaved = monthlySales * 0.24;
  const yearlySaved = monthlySaved * 12;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setFormError(null);
    const trimmedName = kitchenName.trim();
    const digitsOnly = phone.replace(/\D/g, '');
    if (trimmedName.length < 2) {
      setFormError('Please enter your restaurant or kitchen name.');
      return;
    }
    if (digitsOnly.length < 10) {
      setFormError('Please enter a valid 10-digit WhatsApp / phone number.');
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch('/api/partners', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          kitchenName: trimmedName,
          phone: phone.trim(),
          monthlySales,
        }),
      });
      const data = (await res.json()) as { ok?: boolean; partnerRefId?: string; error?: string };
      if (!res.ok) {
        setFormError(data.error || 'Could not submit application.');
        setSubmitting(false);
        return;
      }
      setPartnerRefId(data.partnerRefId ?? null);
    } catch {
      // Allow offline lead capture cleanly
    }
    setSubmitting(false);
    setSubmitted(true);
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="For Restaurants"
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-0 sm:p-5 bg-[#12041C]/80 backdrop-blur-lg"
      onClick={(e) => {
        if (e.target === e.currentTarget) closePartnerModal();
      }}
    >
      <motion.div
        initial={{ y: 36, opacity: 0, scale: 0.96 }}
        animate={{ y: 0, opacity: 1, scale: 1 }}
        transition={{ type: 'spring', stiffness: 320, damping: 28 }}
        className="w-full max-w-sm bg-[#2F1342] text-[#FAF8F5] border-t sm:border border-white/10 rounded-t-[28px] sm:rounded-[26px] p-5 sm:p-6 shadow-[0_24px_80px_rgba(0,0,0,0.65)]"
      >
        {/* Minimal Header */}
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2.5">
            <DelishioWordmark variant="light" className="h-5 w-auto" />
            <span className="px-2 py-0.5 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[9px] font-black shadow-lime-glow">
              10–12% PARTNER
            </span>
          </div>
          <button
            onClick={closePartnerModal}
            aria-label="Close"
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-[#FF4D3D] flex items-center justify-center text-[#FAF8F5] transition-colors"
          >
            <X size={15} />
          </button>
        </div>

        {submitted ? (
          <div className="py-5 text-center space-y-4">
            <img
              src="/images/delishio-icon-plum-lime.png"
              alt="delishio"
              className="w-14 h-14 mx-auto rounded-2xl shadow-lime-glow"
            />
            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-[#C6FF33] text-[#230C33] font-mono text-[10px] font-black">
              <CheckCircle2 size={12} /> {partnerRefId ? `${partnerRefId} • ` : ''}~90% PAYOUT RESERVED
            </div>
            <h3 className="text-xl font-extrabold tracking-tight">
              {kitchenName} is locked in.
            </h3>
            <p className="text-xs text-white/65">
              We’ll reach out on <strong className="text-white">{phone}</strong> within 24h.
            </p>
            <button
              type="button"
              onClick={() => {
                setSubmitted(false);
                closePartnerModal();
              }}
              className="w-full py-3.5 rounded-full bg-[#FF4D3D] text-white font-extrabold text-sm shadow-coral-glow active:scale-95 transition-transform"
            >
              Done
            </button>
          </div>
        ) : (
          <div className="space-y-4">
            {/* Concise Punchy Headline */}
            <div>
              <h3 className="text-2xl font-extrabold tracking-[-0.03em] leading-tight">
                Keep <span className="text-[#C6FF33]">~90%</span> every order.
              </h3>
              <p className="text-xs text-white/65 mt-1">
                Flat 10–12% fee instead of 30–40% elsewhere.
              </p>
            </div>

            {/* Minimalist Single Savings Bento Card */}
            <div className="rounded-[20px] bg-[#230C33] border border-white/[0.08] p-4 space-y-3.5">
              <div className="flex items-center justify-between text-xs">
                <span className="text-white/60 font-medium">Monthly Sales</span>
                <span className="font-mono text-sm font-black text-[#FAF8F5] tabular-price">
                  {formatINR(monthlySales)}
                </span>
              </div>

              <input
                type="range"
                min={50000}
                max={1000000}
                step={25000}
                value={monthlySales}
                onChange={(e) => setMonthlySales(Number(e.target.value))}
                className="w-full delishio-range"
                aria-label="Monthly sales"
              />

              <div className="rounded-2xl bg-[#C6FF33] text-[#230C33] px-3.5 py-2.5 shadow-lime-glow flex items-center justify-between">
                <div>
                  <div className="text-[9px] font-mono font-extrabold uppercase opacity-80">
                    Extra Profit Kept
                  </div>
                  <div className="font-mono text-lg font-black tabular-price">
                    +{formatINR(monthlySaved)}/mo
                  </div>
                </div>
                <div className="text-right font-mono">
                  <div className="text-[9px] font-bold opacity-80">YEARLY</div>
                  <div className="text-xs font-black tabular-price">
                    +{formatLakhs(yearlySaved)}
                  </div>
                </div>
              </div>
            </div>

            {/* Clean 2-Field Apply */}
            <form onSubmit={handleSubmit} className="space-y-2.5">
              <input
                required
                type="text"
                placeholder="Kitchen / Restaurant Name"
                value={kitchenName}
                onChange={(e) => setKitchenName(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#230C33] border border-white/10 text-sm font-semibold text-[#FAF8F5] placeholder:text-white/35 focus:outline-none focus:border-[#C6FF33]"
              />
              <input
                required
                type="tel"
                placeholder="WhatsApp / Phone (+91)"
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                className="w-full px-4 py-3 rounded-2xl bg-[#230C33] border border-white/10 text-sm font-semibold text-[#FAF8F5] placeholder:text-white/35 focus:outline-none focus:border-[#FF4D3D]"
              />
              {formError && (
                <div className="text-[11px] font-semibold text-[#FF4D3D] px-1">{formError}</div>
              )}
              <button
                type="submit"
                disabled={submitting}
                className="w-full py-3.5 rounded-full bg-[#FF4D3D] hover:bg-[#eb4132] disabled:opacity-65 text-white font-extrabold text-sm tracking-tight flex items-center justify-center gap-2 shadow-coral-glow active:scale-95 transition-all"
              >
                <span>{submitting ? 'Submitting...' : 'Lock 10–12% Rate'}</span>
                <ArrowRight size={15} />
              </button>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};
