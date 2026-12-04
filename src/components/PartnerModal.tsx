import React, { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X,
  ArrowRight,
  ArrowLeft,
  ArrowUpRight,
  Utensils,
  Flame,
  Coffee,
  Store,
  MapPin,
  Check,
  Copy,
  ShieldCheck,
  Mail,
  Loader2,
} from 'lucide-react';
import { playTactileClick } from '../utils/sound';
import { DelishioLogo, DelishioMark } from './DelishioLogo';
import { TrustHandshakeAnimation } from './DelishioCreatives';
import { submitPartnerLead, validateEmail, validateIndianPhone } from '../utils/leadSubmit';
import { trackEvent } from '../utils/analytics';

interface PartnerModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const FORMATS = [
  { id: 'Dine-In Restaurant', label: 'Dine-In', sub: 'Tables + Delivery', icon: Utensils },
  { id: 'Cloud Kitchen', label: 'Cloud Kitchen', sub: 'Delivery-first craft', icon: Flame },
  { id: 'Cafe & Bakery', label: 'Cafe / Bakery', sub: 'Coffee & bakes', icon: Coffee },
  { id: 'QSR / Street Craft', label: 'QSR / Chain', sub: 'High-speed kitchen', icon: Store },
];

const ZONES = [
  { id: 'West Delhi', sub: 'Rajouri, Punjabi Bagh, Janakpuri', tag: 'Phase 1 Live', hot: true },
  { id: 'South / Central Delhi', sub: 'Saket, GK, CP, Karol Bagh', tag: 'Phase 2', hot: false },
  { id: 'Noida & Gurugram', sub: 'NCR expansion hubs', tag: 'Phase 2', hot: false },
  { id: 'Bengaluru / Tier 1', sub: 'Upcoming metro cohort', tag: 'Waitlist', hot: false },
];

const VIBE_GOALS = [
  'Protect our margins',
  'Own repeat diners',
  'Ditch ₹0+ hidden fees',
  'Table QR storefront',
];

const SPARKS = [
  { x: -110, y: -70, color: '#FF4D3D', size: 8, delay: 0.02 },
  { x: 115, y: -65, color: '#B9F527', size: 7, delay: 0.05 },
  { x: -85, y: -105, color: '#F59E0B', size: 6, delay: 0.08 },
  { x: 90, y: -110, color: '#FF4D3D', size: 9, delay: 0.04 },
  { x: -135, y: 15, color: '#B9F527', size: 6, delay: 0.1 },
  { x: 135, y: 20, color: '#F59E0B', size: 7, delay: 0.06 },
  { x: -50, y: -125, color: '#230C33', size: 5, delay: 0.09 },
  { x: 45, y: -125, color: '#FF4D3D', size: 6, delay: 0.03 },
];

export const PartnerModal: React.FC<PartnerModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState<1 | 2 | 3>(1);
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveredToBackend, setDeliveredToBackend] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);
  const [passCode] = useState(() => `DEL-${Math.floor(100 + Math.random() * 899)}`);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });

  const [formData, setFormData] = useState({
    businessName: '',
    ownerName: '',
    outletType: 'Dine-In Restaurant',
    region: 'West Delhi',
    phone: '',
    email: '',
    goals: ['Protect our margins'] as string[],
  });

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmitted(false);
        setStep(1);
        setErrorMsg(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const toggleGoal = (goal: string) => {
    playTactileClick('tap');
    setFormData((prev) => ({
      ...prev,
      goals: prev.goals.includes(goal)
        ? prev.goals.filter((g) => g !== goal)
        : [...prev.goals, goal],
    }));
  };

  const nextStep = () => {
    if (step === 1 && !formData.businessName.trim()) {
      setErrorMsg('Please enter your kitchen or cafe name.');
      return;
    }
    setErrorMsg(null);
    playTactileClick('tab');
    setStep((s) => (s < 3 ? ((s + 1) as 1 | 2 | 3) : s));
  };

  const prevStep = () => {
    setErrorMsg(null);
    playTactileClick('tap');
    setStep((s) => (s > 1 ? ((s - 1) as 1 | 2 | 3) : s));
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!formData.ownerName.trim()) {
      setErrorMsg('Please enter your name.');
      return;
    }
    if (!validateIndianPhone(formData.phone)) {
      setErrorMsg('Enter a valid 10-digit Indian mobile number (e.g. +91 98110 12345).');
      return;
    }
    if (!validateEmail(formData.email)) {
      setErrorMsg('Enter a valid email address.');
      return;
    }

    setSubmitting(true);
    const result = await submitPartnerLead({ ...formData, passCode });
    setSubmitting(false);

    if (!result.ok) {
      setErrorMsg(result.error || 'Could not submit right now. Please try again.');
      return;
    }

    playTactileClick('success');
    setDeliveredToBackend(result.deliveredToBackend);
    setSubmitted(true);
    trackEvent('pre_register_kitchen', {
      region: formData.region,
      outlet_type: formData.outletType,
    });
  };

  const handleClose = () => {
    playTactileClick('tab');
    setSubmitted(false);
    setStep(1);
    setCopied(false);
    setErrorMsg(null);
    onClose();
  };

  const handleCopyCode = () => {
    playTactileClick('pop');
    navigator.clipboard?.writeText(passCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleCardMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 10, ry: px * 12 });
  };

  const mailtoFallbackHref = `mailto:partnerships@delishio.com?subject=${encodeURIComponent(
    `Founding Partner Pre-Registration — ${formData.businessName} (${passCode})`
  )}&body=${encodeURIComponent(
    `Kitchen/Cafe: ${formData.businessName}\nOwner: ${formData.ownerName}\nFormat: ${formData.outletType}\nZone: ${formData.region}\nPhone: ${formData.phone}\nEmail: ${formData.email}\nPass ID: ${passCode}`
  )}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="partner-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0E0D0C]/75 backdrop-blur-lg"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <motion.div
        data-lenis-prevent
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.96, y: 10 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-xl max-h-[88dvh] flex flex-col overflow-hidden rounded-[26px] sm:rounded-[32px] bg-[#FAF7F2] text-delishio-ink border border-black/10 shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
      >
        {submitted ? (
          <div className="flex flex-col flex-1 min-h-0">
            {/* Clean Top Bar */}
            <div className="flex-shrink-0 px-4 sm:px-7 pt-4 pb-2 flex items-center justify-end">
              <button
                onClick={handleClose}
                className="w-9 h-9 rounded-full bg-white hover:bg-delishio-ink hover:text-white text-delishio-muted border border-black/10 flex items-center justify-center transition-colors shadow-sm"
                aria-label="Close dialog"
              >
                <X size={16} />
              </button>
            </div>

            {/* Scrollable Confirmation Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-7 pb-4 text-center relative">
              <div className="relative flex justify-center items-center h-2 pointer-events-none">
                {SPARKS.map((s, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ x: 0, y: 30, scale: 0, opacity: 1 }}
                    animate={{ x: s.x, y: s.y, scale: [0, 1.2, 0.8], opacity: [1, 1, 0] }}
                    transition={{ duration: 0.9, delay: s.delay, ease: 'easeOut' }}
                    style={{ width: s.size, height: s.size, backgroundColor: s.color }}
                    className="absolute rounded-full"
                  />
                ))}
              </div>

              <TrustHandshakeAnimation badgeLabel="Founding Pact Sealed • 10–12% Rate" />

              <motion.h3
                id="partner-modal-title"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="text-xl sm:text-3xl font-black tracking-tight text-delishio-ink"
              >
                Welcome to the Founding Cohort.
              </motion.h3>

              <motion.p
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="text-xs sm:text-sm text-delishio-muted mt-1.5 max-w-md mx-auto leading-relaxed"
              >
                Respect, <strong className="text-delishio-ink">{formData.ownerName || 'Chef'}</strong>. You didn’t just fill a form — you chose 90% margins for your kitchen and honest prices for your neighborhood.
              </motion.p>

              {/* Interactive 3D Tiltable Founding Kitchen Pass */}
              <motion.div
                initial={{ opacity: 0, scale: 0.9, y: 16 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ delay: 0.25, type: 'spring', stiffness: 200, damping: 20 }}
                onMouseMove={handleCardMove}
                onMouseLeave={() => setTilt({ rx: 0, ry: 0 })}
                style={{
                  transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
                  transition: 'transform 0.15s ease-out',
                }}
                className="my-4 sm:my-5 mx-auto max-w-sm rounded-[24px] bg-[#230C33] text-white p-5 sm:p-6 text-left shadow-[0_20px_44px_rgba(35,12,51,0.34)] border border-white/15 relative overflow-hidden cursor-default"
              >
                <div className="relative z-10">
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <DelishioLogo variant="light" className="h-5 sm:h-6 w-auto" />
                    <span className="px-2.5 py-0.5 rounded-full bg-delishio-lime font-mono text-[10px] text-delishio-limeInk font-extrabold whitespace-nowrap">
                      10–12% RATE • 90% YOURS
                    </span>
                  </div>

                  <div className="mb-4">
                    <div className="text-[10px] font-mono uppercase tracking-widest text-white/50">
                      KITCHEN / BRAND
                    </div>
                    <div className="text-lg sm:text-xl font-black tracking-tight text-white truncate mt-0.5">
                      {formData.businessName || 'Founding Kitchen'}
                    </div>
                    <div className="text-xs text-white/65 mt-0.5">
                      {formData.outletType} • {formData.region}
                    </div>
                  </div>

                  <div className="pt-3 border-t border-white/15 flex items-center justify-between">
                    <div>
                      <div className="text-[9px] font-mono uppercase text-white/50">COHORT ID</div>
                      <div className="font-mono text-sm font-bold text-delishio-ember">{passCode}</div>
                    </div>
                    <button
                      type="button"
                      onClick={handleCopyCode}
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-mono text-white transition-colors"
                    >
                      {copied ? <Check size={12} className="text-delishio-lime" /> : <Copy size={12} />}
                      <span>{copied ? 'Copied' : 'Copy ID'}</span>
                    </button>
                  </div>
                </div>
              </motion.div>

              <div className="grid grid-cols-3 gap-2 max-w-sm mx-auto text-left">
                <div className="p-2.5 rounded-2xl bg-white border border-black/[0.06]">
                  <div className="text-[10px] font-mono font-bold text-delishio-basil">01 DONE</div>
                  <div className="text-[11px] font-bold text-delishio-ink mt-0.5">Slot Reserved</div>
                </div>
                <div className="p-2.5 rounded-2xl bg-white border border-black/[0.06]">
                  <div className="text-[10px] font-mono font-bold text-delishio-ember">02 NEXT</div>
                  <div className="text-[11px] font-bold text-delishio-ink mt-0.5">Delhi Team Call</div>
                </div>
                <div className="p-2.5 rounded-2xl bg-white border border-black/[0.06]">
                  <div className="text-[10px] font-mono font-bold text-delishio-muted">03 LAUNCH</div>
                  <div className="text-[11px] font-bold text-delishio-ink mt-0.5">₹0 Setup & QR</div>
                </div>
              </div>
            </div>

            {/* Pinned Confirmation Footer */}
            <div className="flex-shrink-0 px-4 sm:px-7 py-3.5 sm:py-4 border-t border-black/[0.06] bg-[#FAF7F2] flex flex-wrap items-center justify-center gap-2.5">
              {!deliveredToBackend && (
                <a
                  href={mailtoFallbackHref}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-delishio-ember hover:bg-delishio-emberDark text-white font-bold text-xs uppercase tracking-wider transition-all active:scale-95"
                >
                  <Mail size={14} />
                  <span>Send via Email</span>
                </a>
              )}
              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-delishio-ink hover:bg-delishio-ember text-white font-bold text-xs uppercase tracking-wider transition-all active:scale-95"
              >
                Back to Delishio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col flex-1 min-h-0">
            {/* Sticky Header Row: Step Badge + Progress Dots + Aligned Close X */}
            <div className="flex-shrink-0 px-4 sm:px-7 pt-4 sm:pt-5 pb-3 border-b border-black/[0.06] flex items-center justify-between gap-2 bg-[#FAF7F2]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.07] text-[11px] font-mono uppercase tracking-wider font-bold text-delishio-ember shadow-sm whitespace-nowrap">
                <span className="w-1.5 h-1.5 rounded-full bg-delishio-ember animate-ping" />
                <span>Step {step} of 3</span>
              </div>

              <div className="flex items-center gap-2.5">
                <div className="flex items-center gap-1.5">
                  {[1, 2, 3].map((s) => (
                    <div
                      key={s}
                      className={`h-1.5 rounded-full transition-all duration-300 ${
                        s === step
                          ? 'w-6 sm:w-8 bg-delishio-ember'
                          : s < step
                            ? 'w-4 bg-[#10B981]'
                            : 'w-4 bg-black/10'
                      }`}
                    />
                  ))}
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className="w-8 h-8 sm:w-9 sm:h-9 rounded-full bg-white hover:bg-delishio-ink hover:text-white text-delishio-muted border border-black/10 flex items-center justify-center transition-colors shadow-sm flex-shrink-0"
                  aria-label="Close dialog"
                >
                  <X size={15} />
                </button>
              </div>
            </div>

            {/* Scrollable Form Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-7 py-4">
              {step > 1 && formData.businessName.trim() && (
                <motion.div
                  initial={{ opacity: 0, y: -6 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="mb-4 px-3.5 py-2.5 rounded-2xl bg-[#230C33] text-white flex items-center justify-between text-xs shadow-md"
                >
                  <div className="flex items-center gap-2 truncate">
                    <DelishioMark variant="light" className="w-5 h-5 flex-shrink-0" />
                    <span className="font-bold truncate">{formData.businessName}</span>
                    <span className="text-white/40">•</span>
                    <span className="text-white/70 font-mono text-[11px] truncate">{formData.region}</span>
                  </div>
                  <span className="font-mono text-[10px] text-delishio-lime font-bold whitespace-nowrap ml-2">
                    10–12% RATE
                  </span>
                </motion.div>
              )}

              {errorMsg && (
                <div className="mb-3 px-3.5 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {errorMsg}
                </div>
              )}

              <AnimatePresence mode="wait">
                {step === 1 && (
                  <motion.div
                    key="step1"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 id="partner-modal-title" className="text-xl sm:text-3xl font-black tracking-tight">
                        First up, your kitchen.
                      </h3>
                      <p className="text-xs sm:text-sm text-delishio-muted mt-0.5">
                        Claim your founding partner spot for our West Delhi pilot.
                      </p>
                    </div>

                    <div>
                      <div className="flex items-center justify-between mb-1.5">
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold">
                          Kitchen / Restaurant / Cafe Name *
                        </label>
                        {formData.businessName.trim().length > 0 && (
                          <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#059669]">
                            <Check size={11} /> Looks good
                          </span>
                        )}
                      </div>
                      <div className="relative">
                        <input
                          required
                          type="text"
                          placeholder="e.g. Copper Tawa"
                          value={formData.businessName}
                          onChange={(e) => {
                            setErrorMsg(null);
                            setFormData({ ...formData, businessName: e.target.value });
                          }}
                          className={`w-full pl-4 pr-11 py-3 sm:py-3.5 rounded-2xl border-2 text-base font-semibold text-delishio-ink placeholder:text-black/30 focus:outline-none transition-all duration-300 ${
                            formData.businessName.trim().length > 0
                              ? 'bg-[#F0FFF7] border-[#34D399] shadow-[0_0_0_4px_rgba(185,245,39,0.28),0_8px_20px_rgba(52,211,153,0.18)]'
                              : 'bg-white border-black/[0.08] focus:border-delishio-ember shadow-sm'
                          }`}
                        />
                        {formData.businessName.trim().length > 0 && (
                          <span className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#34D399] text-[#052E16] flex items-center justify-center shadow-sm">
                            <Check size={14} strokeWidth={2.75} />
                          </span>
                        )}
                      </div>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold mb-2">
                        Pick Your Format
                      </label>
                      <div className="grid grid-cols-2 gap-2 sm:gap-2.5">
                        {FORMATS.map((f) => {
                          const Icon = f.icon;
                          const selected = formData.outletType === f.id;
                          return (
                            <button
                              key={f.id}
                              type="button"
                              onClick={() => {
                                playTactileClick('tab');
                                setFormData({ ...formData, outletType: f.id });
                              }}
                              className={`p-2.5 sm:p-3.5 rounded-2xl border-2 text-left transition-all flex flex-col min-[420px]:flex-row items-start min-[420px]:items-center gap-2 sm:gap-3 ${
                                selected
                                  ? 'bg-white border-delishio-ember shadow-md'
                                  : 'bg-white/75 border-black/[0.06] hover:bg-white'
                              }`}
                            >
                              <div
                                className={`w-8 h-8 sm:w-9 sm:h-9 rounded-xl flex items-center justify-center flex-shrink-0 transition-colors ${
                                  selected
                                    ? 'bg-delishio-ember text-white'
                                    : 'bg-delishio-sand text-delishio-ink'
                                }`}
                              >
                                <Icon size={15} />
                              </div>
                              <div className="min-w-0 w-full">
                                <div className="text-xs font-extrabold text-delishio-ink leading-tight">{f.label}</div>
                                <div className="text-[10px] sm:text-[11px] text-delishio-muted leading-tight mt-0.5 truncate">{f.sub}</div>
                              </div>
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 2 && (
                  <motion.div
                    key="step2"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-4"
                  >
                    <div>
                      <h3 id="partner-modal-title" className="text-xl sm:text-3xl font-black tracking-tight">
                        Where do you cook?
                      </h3>
                      <p className="text-xs sm:text-sm text-delishio-muted mt-0.5">
                        We’re starting in West Delhi and expanding city-by-city.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {ZONES.map((z) => {
                        const selected = formData.region === z.id;
                        return (
                          <button
                            key={z.id}
                            type="button"
                            onClick={() => {
                              playTactileClick('tab');
                              setFormData({ ...formData, region: z.id });
                            }}
                            className={`p-3 rounded-2xl border-2 text-left transition-all ${
                              selected
                                ? 'bg-white border-delishio-ember shadow-md'
                                : 'bg-white/75 border-black/[0.06] hover:bg-white'
                            }`}
                          >
                            <div className="flex items-center justify-between gap-2 mb-0.5">
                              <span className="inline-flex items-center gap-1 text-xs font-extrabold text-delishio-ink">
                                <MapPin size={13} className={selected ? 'text-delishio-ember' : 'text-delishio-muted'} />
                                {z.id}
                              </span>
                              <span
                                className={`text-[10px] font-mono px-2 py-0.5 rounded-full font-bold whitespace-nowrap ${
                                  z.hot
                                    ? 'bg-delishio-ember/15 text-delishio-ember'
                                    : 'bg-delishio-sand text-delishio-muted'
                                }`}
                              >
                                {z.tag}
                              </span>
                            </div>
                            <div className="text-[11px] text-delishio-muted">{z.sub}</div>
                          </button>
                        );
                      })}
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold mb-2">
                        What matters most to you? (Tap any)
                      </label>
                      <div className="flex flex-wrap gap-1.5 sm:gap-2">
                        {VIBE_GOALS.map((g) => {
                          const active = formData.goals.includes(g);
                          return (
                            <button
                              key={g}
                              type="button"
                              onClick={() => toggleGoal(g)}
                              className={`px-3 py-1.5 rounded-full text-xs font-semibold border transition-all ${
                                active
                                  ? 'bg-delishio-ink text-white border-delishio-ink'
                                  : 'bg-white text-delishio-muted border-black/10 hover:border-black/25'
                              }`}
                            >
                              {active ? '✓ ' : '+ '}
                              {g}
                            </button>
                          );
                        })}
                      </div>
                    </div>
                  </motion.div>
                )}

                {step === 3 && (
                  <motion.div
                    key="step3"
                    initial={{ opacity: 0, x: 18 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -18 }}
                    transition={{ duration: 0.22 }}
                    className="space-y-3.5"
                  >
                    <div>
                      <h3 id="partner-modal-title" className="text-xl sm:text-3xl font-black tracking-tight">
                        Where should we reach you?
                      </h3>
                      <p className="text-xs sm:text-sm text-delishio-muted mt-0.5">
                        Our Delhi founding team personally reaches out — zero automated spam.
                      </p>
                    </div>

                    <div>
                      <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold mb-1">
                        Your Name *
                      </label>
                      <input
                        required
                        type="text"
                        placeholder="e.g. Aman Khurana"
                        value={formData.ownerName}
                        onChange={(e) => {
                          setErrorMsg(null);
                          setFormData({ ...formData, ownerName: e.target.value });
                        }}
                        className={`w-full px-4 py-3 rounded-2xl border-2 text-base sm:text-sm font-semibold text-delishio-ink placeholder:text-black/30 focus:outline-none transition-all ${
                          formData.ownerName.trim().length > 1
                            ? 'bg-[#F0FFF7] border-[#34D399] shadow-[0_0_0_3px_rgba(185,245,39,0.22)]'
                            : 'bg-white border-black/10 focus:border-delishio-ember'
                        }`}
                      />
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold mb-1">
                          Phone / WhatsApp *
                        </label>
                        <input
                          required
                          type="tel"
                          placeholder="+91 98110 12345"
                          value={formData.phone}
                          onChange={(e) => {
                            setErrorMsg(null);
                            setFormData({ ...formData, phone: e.target.value });
                          }}
                          className={`w-full px-4 py-3 rounded-2xl border-2 text-base sm:text-sm font-semibold text-delishio-ink placeholder:text-black/30 focus:outline-none transition-all ${
                            validateIndianPhone(formData.phone)
                              ? 'bg-[#F0FFF7] border-[#34D399] shadow-[0_0_0_3px_rgba(185,245,39,0.22)]'
                              : 'bg-white border-black/10 focus:border-delishio-ember'
                          }`}
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold mb-1">
                          Business Email *
                        </label>
                        <input
                          required
                          type="email"
                          placeholder="aman@kitchen.in"
                          value={formData.email}
                          onChange={(e) => {
                            setErrorMsg(null);
                            setFormData({ ...formData, email: e.target.value });
                          }}
                          className={`w-full px-4 py-3 rounded-2xl border-2 text-base sm:text-sm font-semibold text-delishio-ink placeholder:text-black/30 focus:outline-none transition-all ${
                            validateEmail(formData.email)
                              ? 'bg-[#F0FFF7] border-[#34D399] shadow-[0_0_0_3px_rgba(185,245,39,0.22)]'
                              : 'bg-white border-black/10 focus:border-delishio-ember'
                          }`}
                        />
                      </div>
                    </div>

                    <div className="p-3 rounded-2xl bg-[#230C33] flex items-center gap-2.5 text-xs text-white font-medium">
                      <ShieldCheck size={16} className="text-delishio-lime flex-shrink-0" />
                      <span><strong className="text-delishio-lime">10–12% Flat Rate (Keep ~90%)</strong> • ₹0 onboarding & free counter kit.</span>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Pinned Bottom Action Footer — Always Visible on Mobile */}
            <div className="flex-shrink-0 px-4 sm:px-7 pt-3 pb-4 sm:pb-5 border-t border-black/[0.06] bg-[#FAF7F2]">
              {step === 1 && (
                <button
                  type="button"
                  onClick={nextStep}
                  className="group w-full inline-flex items-center justify-between pl-6 pr-2.5 py-2.5 rounded-full bg-delishio-ink hover:bg-[#311346] text-white font-bold text-sm transition-all active:scale-95 shadow-lg"
                >
                  <span>Continue to Location</span>
                  <span className="w-9 h-9 rounded-full bg-delishio-ember text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                    <ArrowRight size={16} />
                  </span>
                </button>
              )}

              {step === 2 && (
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-black/10 text-delishio-ink flex items-center justify-center hover:bg-delishio-sand transition-colors flex-shrink-0"
                    aria-label="Previous step"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="button"
                    onClick={nextStep}
                    className="group flex-1 inline-flex items-center justify-between pl-5 sm:pl-6 pr-2.5 py-2.5 rounded-full bg-delishio-ink text-white font-bold text-sm transition-all active:scale-95 shadow-lg"
                  >
                    <span>Final Step: Contact</span>
                    <span className="w-9 h-9 rounded-full bg-delishio-ember text-white flex items-center justify-center group-hover:translate-x-0.5 transition-transform">
                      <ArrowRight size={16} />
                    </span>
                  </button>
                </div>
              )}

              {step === 3 && (
                <div className="flex items-center gap-2.5 sm:gap-3">
                  <button
                    type="button"
                    onClick={prevStep}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-white border border-black/10 text-delishio-ink flex items-center justify-center hover:bg-delishio-sand transition-colors flex-shrink-0"
                    aria-label="Previous step"
                  >
                    <ArrowLeft size={16} />
                  </button>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="group flex-1 inline-flex items-center justify-between pl-5 sm:pl-6 pr-2.5 py-2.5 rounded-full bg-delishio-ember hover:bg-delishio-ink disabled:opacity-70 text-white font-bold text-sm transition-all shadow-lg shadow-delishio-ember/25 active:scale-95"
                  >
                    <span>{submitting ? 'Reserving Pass...' : 'Claim Founding Pass'}</span>
                    <span className="w-9 h-9 rounded-full bg-white text-delishio-ink flex items-center justify-center group-hover:rotate-12 transition-transform">
                      {submitting ? <Loader2 size={16} className="animate-spin" /> : <ArrowUpRight size={16} />}
                    </span>
                  </button>
                </div>
              )}
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
