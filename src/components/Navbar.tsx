import React, { useState, useEffect } from 'react';
import { ArrowUpRight, Menu, X, Volume2, VolumeX } from 'lucide-react';
import { playTactileClick, toggleSound } from '../utils/sound';
import { DelishioLogo } from './DelishioLogo';

interface NavbarProps {
  onOpenPartnerModal: () => void;
  onOpenOrderModal: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenPartnerModal, onOpenOrderModal }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > window.innerHeight * 0.72);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    if (!mobileMenuOpen) return;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setMobileMenuOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileMenuOpen]);

  const handleSoundToggle = () => {
    const nextState = toggleSound();
    setSoundOn(nextState);
    if (nextState) {
      playTactileClick('pop');
    }
  };

  const scrollTo = (id: string) => {
    playTactileClick('tab');
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 84;
      const bodyRect = document.body.getBoundingClientRect().top;
      const elementRect = element.getBoundingClientRect().top;
      window.scrollTo({
        top: elementRect - bodyRect - offset,
        behavior: 'smooth'
      });
    }
  };

  return (
    <>
      <header
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? 'py-3 sm:py-3.5 bg-[#FAF7F2]/92 backdrop-blur-xl border-b border-[#230C33]/[0.08] shadow-[0_6px_24px_rgba(35,12,51,0.06)]'
            : 'py-4 sm:py-5 lg:py-6 bg-gradient-to-b from-[#230C33]/80 via-[#230C33]/30 to-transparent'
        }`}
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10 flex items-center justify-between md:gap-3 lg:grid lg:grid-cols-[1fr_auto_1fr] lg:gap-5">
          {/* Left: Logo */}
          <div className="flex items-center lg:justify-self-start flex-shrink-0">
            <a
              href="#"
              onClick={(e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: 'smooth' });
                playTactileClick('tap');
              }}
              className="group inline-flex items-center select-none transition-transform duration-300 hover:scale-[1.03]"
              aria-label="Delishio Home"
            >
              <DelishioLogo
                variant={isScrolled ? 'dark' : 'light'}
                className="h-7 sm:h-8 lg:h-9 w-auto transition-all duration-300"
              />
            </a>
          </div>

          {/* Dead-Center Floating Pill Nav (Tablet + Laptop + Desktop) */}
          <nav
            aria-label="Primary navigation"
            className={`hidden md:inline-flex items-center gap-0.5 lg:gap-1 p-1 rounded-full border backdrop-blur-md transition-all duration-300 lg:justify-self-center ${
              isScrolled
                ? 'bg-[#230C33]/[0.05] border-[#230C33]/[0.08] text-delishio-ink/75'
                : 'bg-white/[0.08] border-white/[0.14] text-white/85'
            }`}
          >
            <button
              onClick={() => scrollTo('partner-rates')}
              className={`px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] font-semibold tracking-tight transition-all whitespace-nowrap ${
                isScrolled
                  ? 'hover:bg-white hover:text-delishio-ink hover:shadow-sm'
                  : 'hover:bg-white/15 hover:text-white'
              }`}
            >
              10–12% Rates
            </button>
            <button
              onClick={() => scrollTo('why')}
              className={`px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] font-semibold tracking-tight transition-all whitespace-nowrap ${
                isScrolled
                  ? 'hover:bg-white hover:text-delishio-ink hover:shadow-sm'
                  : 'hover:bg-white/15 hover:text-white'
              }`}
            >
              The Bill Test
            </button>
            <button
              onClick={() => scrollTo('ecosystem')}
              className={`px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] font-semibold tracking-tight transition-all whitespace-nowrap ${
                isScrolled
                  ? 'hover:bg-white hover:text-delishio-ink hover:shadow-sm'
                  : 'hover:bg-white/15 hover:text-white'
              }`}
            >
              Ecosystem
            </button>
            <button
              onClick={() => scrollTo('rollout')}
              className={`px-2.5 lg:px-3.5 py-1.5 rounded-full text-xs lg:text-[13px] font-semibold tracking-tight transition-all whitespace-nowrap ${
                isScrolled
                  ? 'hover:bg-white hover:text-delishio-ink hover:shadow-sm'
                  : 'hover:bg-white/15 hover:text-white'
              }`}
            >
              Delhi Pilot
            </button>
          </nav>

          {/* Right Actions (Tablet + Laptop + Desktop) */}
          <div className="hidden md:flex items-center gap-2 lg:gap-2.5 lg:justify-self-end flex-shrink-0">
            <button
              onClick={handleSoundToggle}
              className={`w-8 h-8 lg:w-9 lg:h-9 rounded-full border transition-all flex items-center justify-center flex-shrink-0 ${
                soundOn
                  ? 'bg-delishio-ember/15 text-delishio-ember border-delishio-ember/40'
                  : isScrolled
                    ? 'bg-[#230C33]/[0.04] text-delishio-muted border-[#230C33]/10 hover:text-delishio-ink'
                    : 'bg-white/[0.08] text-white/75 border-white/[0.14] hover:text-white hover:bg-white/15'
              }`}
              title={soundOn ? 'Sound on' : 'Enable subtle click sound'}
              aria-label="Toggle tactile audio"
            >
              {soundOn ? <Volume2 size={14} /> : <VolumeX size={14} />}
            </button>

            <button
              onClick={() => {
                playTactileClick('tap');
                onOpenOrderModal();
              }}
              className={`hidden lg:inline-flex items-center px-3.5 py-2 rounded-full text-xs font-semibold tracking-tight border transition-all whitespace-nowrap leading-none ${
                isScrolled
                  ? 'border-[#230C33]/15 text-delishio-ink hover:bg-[#230C33]/[0.05]'
                  : 'border-white/20 text-white/90 hover:bg-white/10 hover:text-white'
              }`}
            >
              Diner Waitlist
            </button>

            <button
              onClick={() => {
                playTactileClick('pop');
                onOpenPartnerModal();
              }}
              className="group inline-flex items-center justify-center gap-1.5 px-4 lg:px-5 py-2.5 rounded-full text-xs font-bold tracking-tight text-white bg-delishio-ember hover:bg-delishio-emberDark transition-all duration-300 shadow-md shadow-delishio-ember/30 active:scale-95 whitespace-nowrap leading-none"
            >
              <span>Pre-Register</span>
              <ArrowUpRight size={13} className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </button>
          </div>

          {/* Mobile Controls (< 768px) */}
          <div className="flex items-center gap-2 md:hidden flex-shrink-0">
            <button
              onClick={handleSoundToggle}
              className={`w-9 h-9 rounded-full border flex items-center justify-center transition-colors ${
                soundOn
                  ? 'text-delishio-ember border-delishio-ember/40 bg-delishio-ember/10'
                  : isScrolled
                    ? 'text-delishio-muted border-black/10 bg-black/5'
                    : 'text-white/80 border-white/15 bg-white/10'
              }`}
              aria-label="Toggle sound"
            >
              {soundOn ? <Volume2 size={15} /> : <VolumeX size={15} />}
            </button>

            <button
              onClick={() => {
                playTactileClick('pop');
                onOpenPartnerModal();
              }}
              className="hidden min-[400px]:inline-flex items-center gap-1 px-3.5 py-2 rounded-full text-xs font-bold tracking-tight text-white bg-delishio-ember hover:bg-delishio-emberDark transition-all shadow-md shadow-delishio-ember/30 active:scale-95 whitespace-nowrap leading-none"
            >
              <span>Pre-Register</span>
              <ArrowUpRight size={12} />
            </button>

            <button
              onClick={() => {
                playTactileClick('tab');
                setMobileMenuOpen(!mobileMenuOpen);
              }}
              className={`w-9 h-9 rounded-xl border flex items-center justify-center transition-colors ${
                isScrolled
                  ? 'text-delishio-ink bg-black/5 border-black/10'
                  : 'text-white bg-white/10 border-white/15'
              }`}
              aria-label="Toggle menu"
              aria-expanded={mobileMenuOpen}
            >
              {mobileMenuOpen ? <X size={18} /> : <Menu size={18} />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="fixed inset-0 z-40 bg-[#FAF7F2] md:hidden pt-24 pb-8 px-6 sm:px-8 flex flex-col justify-between overflow-y-auto animate-fadeIn">
          <div className="space-y-5">
            <div className="text-[11px] uppercase tracking-widest text-delishio-muted font-mono">
              West Delhi Pilot • Pre-Registration
            </div>
            <button
              onClick={() => scrollTo('partner-rates')}
              className="block w-full text-left text-2xl font-extrabold tracking-tight text-delishio-ember hover:text-delishio-ink py-1.5"
            >
              10–12% Partner Rates
            </button>
            <button
              onClick={() => scrollTo('why')}
              className="block w-full text-left text-2xl font-extrabold tracking-tight text-delishio-ink hover:text-delishio-ember py-1.5"
            >
              The Bill Test
            </button>
            <button
              onClick={() => scrollTo('ecosystem')}
              className="block w-full text-left text-2xl font-extrabold tracking-tight text-delishio-ink hover:text-delishio-ember py-1.5"
            >
              For Diners & Kitchens
            </button>
            <button
              onClick={() => scrollTo('rollout')}
              className="block w-full text-left text-2xl font-extrabold tracking-tight text-delishio-ink hover:text-delishio-ember py-1.5"
            >
              Delhi Pilot Rollout
            </button>
          </div>

          <div className="space-y-3 pt-6 mt-8 border-t border-black/10">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenPartnerModal();
              }}
              className="w-full py-3.5 rounded-full text-center text-sm font-bold bg-delishio-ember text-white shadow-lg flex items-center justify-center gap-2 active:scale-95 transition-transform"
            >
              <span>Pre-Register Your Kitchen</span>
              <ArrowUpRight size={16} />
            </button>
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenOrderModal();
              }}
              className="w-full py-3.5 rounded-full text-center text-sm font-semibold bg-black/5 text-delishio-ink border border-black/10 active:scale-95 transition-transform"
            >
              Join Diner Waitlist
            </button>
          </div>
        </div>
      )}
    </>
  );
};
