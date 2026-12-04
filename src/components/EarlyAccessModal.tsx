import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, ArrowUpRight, ShieldCheck, MapPin, Check, Copy, Mail, Loader2 } from 'lucide-react';
import { playTactileClick } from '../utils/sound';
import { DelishioMark } from './DelishioLogo';
import { TrustHandshakeAnimation } from './DelishioCreatives';
import { submitWaitlistLead, validatePhoneOrEmail } from '../utils/leadSubmit';
import { trackEvent } from '../utils/analytics';

interface EarlyAccessModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const AREAS = [
  { id: 'West Delhi', tag: 'Pilot Live' },
  { id: 'South / Central Delhi', tag: 'Next' },
  { id: 'Noida & Gurugram', tag: 'Next' },
  { id: 'Bengaluru / Tier 1', tag: 'Soon' },
];

const SPARKS = [
  { x: -90, y: -55, color: '#B9F527', size: 7, delay: 0.02 },
  { x: 95, y: -60, color: '#FF4D3D', size: 8, delay: 0.05 },
  { x: -65, y: -95, color: '#F59E0B', size: 6, delay: 0.08 },
  { x: 70, y: -95, color: '#B9F527', size: 7, delay: 0.04 },
];

export const EarlyAccessModal: React.FC<EarlyAccessModalProps> = ({ isOpen, onClose }) => {
  const [submitted, setSubmitted] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [deliveredToBackend, setDeliveredToBackend] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [phoneOrEmail, setPhoneOrEmail] = useState('');
  const [area, setArea] = useState('West Delhi');
  const [copied, setCopied] = useState(false);
  const [passCode] = useState(() => `ZERO-${Math.floor(1000 + Math.random() * 8999)}`);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setSubmitted(false);
        setErrorMsg(null);
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg(null);

    if (!validatePhoneOrEmail(phoneOrEmail)) {
      setErrorMsg('Please enter a valid 10-digit Indian phone number or email address.');
      return;
    }

    setSubmitting(true);
    const result = await submitWaitlistLead({ area, phoneOrEmail: phoneOrEmail.trim(), passCode });
    setSubmitting(false);

    if (!result.ok) {
      setErrorMsg(result.error || 'Could not submit right now. Please try again.');
      return;
    }

    playTactileClick('success');
    setDeliveredToBackend(result.deliveredToBackend);
    setSubmitted(true);
    trackEvent('join_diner_waitlist', { area });
  };

  const handleClose = () => {
    playTactileClick('tab');
    setSubmitted(false);
    setCopied(false);
    setErrorMsg(null);
    onClose();
  };

  const handleCopy = () => {
    playTactileClick('pop');
    navigator.clipboard?.writeText(passCode);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const mailtoHref = `mailto:partnerships@delishio.com?subject=${encodeURIComponent(
    `Diner Waitlist Pass — ${area} (${passCode})`
  )}&body=${encodeURIComponent(`Area: ${area}\nContact: ${phoneOrEmail}\nPass Code: ${passCode}`)}`;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="waitlist-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0E0D0C]/75 backdrop-blur-lg"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <motion.div
        data-lenis-prevent
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md max-h-[88dvh] flex flex-col overflow-hidden rounded-[26px] sm:rounded-[32px] bg-[#FAF7F2] text-delishio-ink border border-black/10 shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
      >
        {submitted ? (
          <div className="flex flex-col flex-1 min-h-0">
            <div className="flex-shrink-0 px-4 sm:px-7 pt-4 pb-2 flex items-center justify-end">
              <button
                onClick={handleClose}
                className="w-9 h-9 rounded-full bg-white hover:bg-delishio-ink hover:text-white text-delishio-muted border border-black/10 flex items-center justify-center transition-colors shadow-sm"
                aria-label="Close dialog"
              >
                <X size={16} />
              </button>
            </div>

            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-7 pb-4 text-center relative">
              <div className="relative flex justify-center items-center h-2 pointer-events-none">
                {SPARKS.map((s, idx) => (
                  <motion.span
                    key={idx}
                    initial={{ x: 0, y: 20, scale: 0, opacity: 1 }}
                    animate={{ x: s.x, y: s.y, scale: [0, 1.2, 0.8], opacity: [1, 1, 0] }}
                    transition={{ duration: 0.85, delay: s.delay, ease: 'easeOut' }}
                    style={{ width: s.size, height: s.size, backgroundColor: s.color }}
                    className="absolute rounded-full"
                  />
                ))}
              </div>

              <TrustHandshakeAnimation badgeLabel="Trust Pact Locked • ₹0 Fee Club" />

              <h3 id="waitlist-modal-title" className="text-xl sm:text-2xl font-black tracking-tight">
                You’re Off the Fee Rollercoaster.
              </h3>
              <p className="text-xs sm:text-sm text-delishio-muted mt-1.5 leading-relaxed">
                By joining <strong className="text-delishio-ink">{area}</strong>, you’re backing local kitchens keeping 90% — and locking your own <strong className="text-delishio-ink">₹0 Platform Fee</strong> pass.
              </p>

              <motion.div
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.15 }}
                className="my-4 p-4 sm:p-5 rounded-3xl bg-[#230C33] text-white text-left relative overflow-hidden shadow-xl"
              >
                <div className="flex items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-delishio-lime font-bold">
                    <DelishioMark variant="light" className="w-5 h-5 flex-shrink-0" />
                    <span className="truncate">DELISHIO • ₹0 FEE PASS</span>
                  </span>
                  <span className="text-[10px] font-mono text-white/60 whitespace-nowrap">{area}</span>
                </div>
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[10px] font-mono text-white/50">PASS CODE</div>
                    <div className="font-mono text-lg font-black text-delishio-ember">{passCode}</div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/10 hover:bg-white/20 text-[11px] font-mono text-white transition-colors"
                  >
                    {copied ? <Check size={12} className="text-delishio-lime" /> : <Copy size={12} />}
                    <span>{copied ? 'Copied' : 'Copy'}</span>
                  </button>
                </div>
              </motion.div>
            </div>

            <div className="flex-shrink-0 px-4 sm:px-7 py-3.5 sm:py-4 border-t border-black/[0.06] bg-[#FAF7F2] flex flex-wrap items-center justify-center gap-2.5">
              {!deliveredToBackend && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-5 py-3 rounded-full bg-delishio-ember hover:bg-delishio-emberDark text-white font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <Mail size={14} />
                  <span>Send via Email</span>
                </a>
              )}
              <button
                onClick={handleClose}
                className="w-full sm:w-auto px-8 py-3 rounded-full bg-delishio-ink hover:bg-delishio-ember text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Back to Delishio
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="flex flex-col flex-1 min-h-0">
            {/* Sticky Header */}
            <div className="flex-shrink-0 px-4 sm:px-7 pt-4 sm:pt-5 pb-3 border-b border-black/[0.06] flex items-center justify-between gap-2 bg-[#FAF7F2]">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.07] text-[11px] font-mono uppercase tracking-wider font-bold text-delishio-ember shadow-sm">
                <span>Diner Waitlist • Delhi Pilot</span>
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

            {/* Scrollable Body */}
            <div className="flex-1 min-h-0 overflow-y-auto overscroll-contain px-4 sm:px-7 py-4 space-y-4">
              <div>
                <h3 id="waitlist-modal-title" className="text-xl sm:text-3xl font-black tracking-tight">
                  Order Without the Extra
                </h3>
                <p className="text-xs sm:text-sm text-delishio-muted mt-0.5">
                  First invite drops when kitchens go live in your area.
                </p>
              </div>

              {errorMsg && (
                <div className="px-3.5 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                  {errorMsg}
                </div>
              )}

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold mb-2">
                  Pick Your Area
                </label>
                <div className="grid grid-cols-2 gap-2">
                  {AREAS.map((a) => {
                    const selected = area === a.id;
                    return (
                      <button
                        key={a.id}
                        type="button"
                        onClick={() => {
                          playTactileClick('tab');
                          setArea(a.id);
                        }}
                        className={`p-2.5 sm:p-3 rounded-2xl border-2 text-left transition-all ${
                          selected
                            ? 'bg-white border-delishio-ember shadow-sm'
                            : 'bg-white/75 border-black/[0.06] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-1 text-xs font-extrabold text-delishio-ink">
                          <MapPin size={12} className={`flex-shrink-0 ${selected ? 'text-delishio-ember' : 'text-delishio-muted'}`} />
                          <span className="truncate">{a.id}</span>
                        </div>
                        <div className="text-[10px] font-mono text-delishio-muted mt-0.5">{a.tag}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <div className="flex items-center justify-between mb-1">
                  <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold">
                    Phone or Email *
                  </label>
                  {validatePhoneOrEmail(phoneOrEmail) && (
                    <span className="inline-flex items-center gap-1 text-[10px] font-mono font-bold text-[#059669]">
                      <Check size={11} /> Valid contact
                    </span>
                  )}
                </div>
                <div className="relative">
                  <input
                    required
                    type="text"
                    placeholder="Enter 10-digit phone or email"
                    value={phoneOrEmail}
                    onChange={(e) => {
                      setErrorMsg(null);
                      setPhoneOrEmail(e.target.value);
                    }}
                    className={`w-full pl-4 pr-11 py-3 rounded-2xl border-2 text-base sm:text-sm font-semibold text-delishio-ink placeholder:text-black/30 focus:outline-none transition-all duration-300 ${
                      validatePhoneOrEmail(phoneOrEmail)
                        ? 'bg-[#F0FFF7] border-[#34D399] shadow-[0_0_0_4px_rgba(185,245,39,0.28),0_8px_20px_rgba(52,211,153,0.18)]'
                        : 'bg-white border-black/10 focus:border-delishio-ember'
                    }`}
                  />
                  {validatePhoneOrEmail(phoneOrEmail) && (
                    <span className="absolute right-3.5 top-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-[#34D399] text-[#052E16] flex items-center justify-center shadow-sm">
                      <Check size={14} strokeWidth={2.75} />
                    </span>
                  )}
                </div>
              </div>

              <div className="p-3 rounded-2xl bg-[#230C33] flex items-center gap-2 text-xs text-white/90">
                <ShieldCheck size={15} className="text-delishio-lime flex-shrink-0" />
                <span>Zero spam. Just your <strong className="text-delishio-lime">₹0 Platform Fee</strong> launch invite.</span>
              </div>
            </div>

            {/* Pinned Bottom Action Button */}
            <div className="flex-shrink-0 px-4 sm:px-7 pt-3 pb-4 sm:pb-5 border-t border-black/[0.06] bg-[#FAF7F2]">
              <button
                type="submit"
                disabled={submitting}
                className="group w-full inline-flex items-center justify-between pl-6 pr-2.5 py-2.5 rounded-full bg-delishio-ember hover:bg-[#230C33] disabled:opacity-70 text-white font-bold text-sm transition-all active:scale-95 shadow-lg"
              >
                <span>{submitting ? 'Unlocking Pass...' : 'Unlock Waitlist Pass'}</span>
                <span className="w-9 h-9 rounded-full bg-[#230C33] group-hover:bg-white group-hover:text-[#230C33] text-white flex items-center justify-center transition-all">
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <ArrowUpRight size={16} />}
                </span>
              </button>
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
};
