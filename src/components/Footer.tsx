import React from 'react';
import { playTactileClick } from '../utils/sound';
import { DelishioLogo } from './DelishioLogo';

interface FooterProps {
  onOpenPartnerModal: () => void;
  onOpenOrderModal: () => void;
}

export const Footer: React.FC<FooterProps> = ({ onOpenPartnerModal, onOpenOrderModal }) => {
  const scrollTo = (id: string) => {
    playTactileClick('tab');
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="w-full bg-delishio-bg text-delishio-ink border-t border-black/[0.07] py-10 sm:py-14 lg:py-16">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-10">
        <div className="flex flex-col lg:flex-row items-start lg:items-center justify-between gap-6 sm:gap-8 pb-8 border-b border-black/[0.07]">
          {/* Brand */}
          <div className="space-y-2">
            <div className="flex items-center">
              <DelishioLogo variant="dark" className="h-7 sm:h-8 w-auto" />
            </div>
            <p className="text-xs text-delishio-muted">
              Food, without the extra. • Delhi Pilot Pre-Registration Open.
            </p>
          </div>

          {/* Crisp Links */}
          <div className="flex flex-wrap items-center gap-x-5 gap-y-2.5 sm:gap-6 text-xs font-semibold text-delishio-muted">
            <button onClick={() => scrollTo('partner-rates')} className="hover:text-delishio-ink transition-colors py-1">
              10–12% Partner Rates
            </button>
            <button onClick={() => scrollTo('why')} className="hover:text-delishio-ink transition-colors py-1">
              Why Delishio
            </button>
            <button onClick={() => scrollTo('ecosystem')} className="hover:text-delishio-ink transition-colors py-1">
              For Kitchens & Diners
            </button>
            <button onClick={() => scrollTo('rollout')} className="hover:text-delishio-ink transition-colors py-1">
              Rollout
            </button>
            <button onClick={onOpenPartnerModal} className="text-delishio-ember hover:underline py-1">
              Pre-Register Kitchen
            </button>
            <button onClick={onOpenOrderModal} className="hover:text-delishio-ink transition-colors py-1">
              Diner Waitlist
            </button>
            <a href="mailto:partnerships@delishio.com" className="hover:text-delishio-ink transition-colors py-1">
              partnerships@delishio.com
            </a>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 sm:gap-4 text-[11px] font-mono text-delishio-muted">
          <div>© 2026 Delishio Technologies Pvt. Ltd.</div>
          <div className="flex items-center gap-5">
            <a href="https://instagram.com" target="_blank" rel="noopener noreferrer" className="hover:text-delishio-ink">
              Instagram
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer" className="hover:text-delishio-ink">
              LinkedIn
            </a>
            <a href="https://x.com" target="_blank" rel="noopener noreferrer" className="hover:text-delishio-ink">
              X
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};
