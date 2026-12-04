import React, { useEffect, useState } from 'react';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PartnerRatesSection } from './components/PartnerRatesSection';
import { ProblemSection } from './components/ProblemSection';
import { EcosystemSection } from './components/EcosystemSection';
import { RolloutSection } from './components/RolloutSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { PartnerModal } from './components/PartnerModal';
import { EarlyAccessModal } from './components/EarlyAccessModal';
import { initAnalytics } from './utils/analytics';

export const App: React.FC = () => {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const lenisRef = React.useRef<Lenis | null>(null);

  useEffect(() => {
    initAnalytics();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion) return;

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
      touchMultiplier: 1.35,
    });
    lenisRef.current = lenis;

    let rafId = 0;
    function raf(time: number) {
      lenis.raf(time);
      rafId = requestAnimationFrame(raf);
    }
    rafId = requestAnimationFrame(raf);

    return () => {
      cancelAnimationFrame(rafId);
      lenis.destroy();
      lenisRef.current = null;
    };
  }, []);

  useEffect(() => {
    const anyModalOpen = partnerModalOpen || orderModalOpen;
    if (anyModalOpen) {
      document.body.style.overflow = 'hidden';
      lenisRef.current?.stop();
    } else {
      document.body.style.overflow = '';
      lenisRef.current?.start();
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [partnerModalOpen, orderModalOpen]);

  return (
    <div className="min-h-screen bg-delishio-bg text-delishio-ink font-sans selection:bg-delishio-ember selection:text-white">
      <Navbar
        onOpenPartnerModal={() => setPartnerModalOpen(true)}
        onOpenOrderModal={() => setOrderModalOpen(true)}
      />

      <main>
        <Hero
          onOpenOrderModal={() => setOrderModalOpen(true)}
          onOpenPartnerModal={() => setPartnerModalOpen(true)}
        />

        <PartnerRatesSection
          onOpenPartnerModal={() => setPartnerModalOpen(true)}
        />

        <ProblemSection />

        <EcosystemSection
          onOpenPartnerModal={() => setPartnerModalOpen(true)}
          onOpenOrderModal={() => setOrderModalOpen(true)}
        />

        <RolloutSection />

        <FinalCTA
          onOpenOrderModal={() => setOrderModalOpen(true)}
          onOpenPartnerModal={() => setPartnerModalOpen(true)}
        />
      </main>

      <Footer
        onOpenPartnerModal={() => setPartnerModalOpen(true)}
        onOpenOrderModal={() => setOrderModalOpen(true)}
      />

      <PartnerModal
        isOpen={partnerModalOpen}
        onClose={() => setPartnerModalOpen(false)}
      />

      <EarlyAccessModal
        isOpen={orderModalOpen}
        onClose={() => setOrderModalOpen(false)}
      />
    </div>
  );
};
