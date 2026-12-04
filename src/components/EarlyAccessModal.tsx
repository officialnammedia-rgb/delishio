import React, { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { X, ArrowUpRight, ShieldCheck, Sparkles, MapPin, Check, Copy, Mail, Loader2 } from 'lucide-react';
import { playTactileClick } from '../utils/sound';
import { DelishioMark } from './DelishioLogo';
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
      className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-[#0E0D0C]/70 backdrop-blur-xl"
      onClick={(e) => {
        if (e.target === e.currentTarget) handleClose();
      }}
    >
      <motion.div
        data-lenis-prevent
        initial={{ opacity: 0, scale: 0.94, y: 18 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
        className="relative w-full max-w-md max-h-[90dvh] overflow-y-auto no-scrollbar rounded-[28px] sm:rounded-[32px] bg-[#FAF7F2] text-delishio-ink border border-black/10 p-5 sm:p-8 shadow-[0_32px_90px_rgba(0,0,0,0.45)]"
      >
        <button
          onClick={handleClose}
          className="absolute top-5 right-5 w-9 h-9 rounded-full bg-white hover:bg-delishio-ink hover:text-white text-delishio-muted border border-black/10 flex items-center justify-center transition-colors shadow-sm"
          aria-label="Close dialog"
        >
          <X size={16} />
        </button>

        {submitted ? (
          <div className="py-4 text-center relative">
            <div className="relative flex justify-center items-center h-3 pointer-events-none">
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

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-delishio-lime text-delishio-limeInk text-[11px] font-mono uppercase font-extrabold mb-3">
              <Sparkles size={12} /> ₹0 Platform Fee Unlocked
            </div>

            <h3 id="waitlist-modal-title" className="text-2xl font-black tracking-tight">
              You’re Off the Fee Rollercoaster.
            </h3>
            <p className="text-sm text-delishio-muted mt-1.5 leading-relaxed">
              We’ve locked your <strong className="text-delishio-ink">₹0 Platform Fee</strong> pass for{' '}
              <strong className="text-delishio-ink">{area}</strong>.
            </p>

            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="my-5 p-5 rounded-3xl bg-[#230C33] text-white text-left relative overflow-hidden shadow-xl"
            >
              <div className="flex items-center justify-between mb-4">
                <span className="inline-flex items-center gap-2 font-mono text-[10px] uppercase tracking-widest text-delishio-lime font-bold">
                  <DelishioMark variant="light" className="w-5 h-5" />
                  <span>DELISHIO • ₹0 PLATFORM FEE PASS</span>
                </span>
                <span className="text-[10px] font-mono text-white/60">{area}</span>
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

            <div className="flex flex-wrap items-center justify-center gap-3">
              {!deliveredToBackend && (
                <a
                  href={mailtoHref}
                  className="inline-flex items-center gap-1.5 px-6 py-3 rounded-full bg-delishio-ember hover:bg-delishio-emberDark text-white font-bold text-xs uppercase tracking-wider transition-colors"
                >
                  <Mail size={14} />
                  <span>Send via Email</span>
                </a>
              )}
              <button
                onClick={handleClose}
                className="px-8 py-3 rounded-full bg-delishio-ink hover:bg-delishio-ember text-white font-bold text-xs uppercase tracking-wider transition-colors"
              >
                Back to Delishio
              </button>
            </div>
          </div>
        ) : (
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-white border border-black/[0.07] text-[11px] font-mono uppercase tracking-wider font-bold text-delishio-ember mb-3">
              <span>Diner Waitlist • Delhi Pilot</span>
            </div>

            <h3 id="waitlist-modal-title" className="text-2xl sm:text-3xl font-black tracking-tight">
              Order Without the Extra
            </h3>
            <p className="text-xs sm:text-sm text-delishio-muted mt-1 mb-5">
              First invite drops when kitchens go live in your area.
            </p>

            {errorMsg && (
              <div className="mb-4 px-4 py-2.5 rounded-2xl bg-red-50 border border-red-200 text-xs font-semibold text-red-700">
                {errorMsg}
              </div>
            )}

            <form onSubmit={handleSubmit} noValidate className="space-y-4">
              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold mb-2">
                  Pick Your Area
                </label>
                <div className="grid grid-cols-1 min-[380px]:grid-cols-2 gap-2">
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
                        className={`p-3 rounded-2xl border-2 text-left transition-all ${
                          selected
                            ? 'bg-white border-delishio-ember shadow-sm'
                            : 'bg-white/60 border-black/[0.06] hover:bg-white'
                        }`}
                      >
                        <div className="flex items-center gap-1 text-xs font-extrabold text-delishio-ink">
                          <MapPin size={12} className={selected ? 'text-delishio-ember' : 'text-delishio-muted'} />
                          <span className="truncate">{a.id}</span>
                        </div>
                        <div className="text-[10px] font-mono text-delishio-muted mt-0.5">{a.tag}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              <div>
                <label className="block text-[11px] font-mono uppercase tracking-wider text-delishio-muted font-bold mb-1">
                  Phone or Email *
                </label>
                <input
                  required
                  type="text"
                  placeholder="Enter 10-digit phone or email"
                  value={phoneOrEmail}
                  onChange={(e) => {
                    setErrorMsg(null);
                    setPhoneOrEmail(e.target.value);
                  }}
                  className="w-full px-4 py-3 rounded-2xl bg-white border border-black/10 text-base sm:text-sm font-semibold text-delishio-ink placeholder:text-black/25 focus:outline-none focus:border-delishio-ember"
                />
              </div>

              <div className="p-3 rounded-2xl bg-[#230C33] flex items-center gap-2 text-xs text-white/90">
                <ShieldCheck size={15} className="text-delishio-lime flex-shrink-0" />
                <span>Zero spam. Just your <strong className="text-delishio-lime">₹0 Platform Fee</strong> launch invite.</span>
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="group w-full inline-flex items-center justify-between pl-6 pr-2.5 py-2.5 rounded-full bg-delishio-ember hover:bg-[#230C33] disabled:opacity-70 text-white font-bold text-sm transition-all active:scale-95"
              >
                <span>{submitting ? 'Unlocking Pass...' : 'Unlock Waitlist Pass'}</span>
                <span className="w-9 h-9 rounded-full bg-[#230C33] group-hover:bg-white group-hover:text-[#230C33] text-white flex items-center justify-center transition-all">
                  {submitting ? <Loader2 size={16} className="animate-spin" /> : <ArrowUpRight size={16} />}
                </span>
              </button>
            </form>
          </div>
        )}
      </motion.div>
    </div>
  );
};
