import React, { Suspense, lazy, useEffect, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import Lenis from 'lenis';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PartnerRatesSection } from './components/PartnerRatesSection';
import { ProblemSection } from './components/ProblemSection';
import { EcosystemSection } from './components/EcosystemSection';
import { RolloutSection } from './components/RolloutSection';
import { FinalCTA } from './components/FinalCTA';
import { Footer } from './components/Footer';
import { initAnalytics } from './utils/analytics';

const PartnerModal = lazy(() =>
  import('./components/PartnerModal').then((m) => ({ default: m.PartnerModal }))
);
const EarlyAccessModal = lazy(() =>
  import('./components/EarlyAccessModal').then((m) => ({ default: m.EarlyAccessModal }))
);

export const App: React.FC = () => {
  const [partnerModalOpen, setPartnerModalOpen] = useState(false);
  const [orderModalOpen, setOrderModalOpen] = useState(false);
  const lenisRef = React.useRef<Lenis | null>(null);

  useEffect(() => {
    initAnalytics();

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isCoarsePointer = window.matchMedia('(pointer: coarse)').matches;
    // Keep native 120Hz hardware scrolling on phones/tablets; run Lenis smooth-wheel on desktop/laptops
    if (prefersReducedMotion || isCoarsePointer) return;

    const lenis = new Lenis({
      lerp: 0.085,
      duration: 1.1,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      orientation: 'vertical',
      smoothWheel: true,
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
    <MotionConfig reducedMotion="user">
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

        <Suspense fallback={null}>
          {partnerModalOpen && (
            <PartnerModal
              isOpen={partnerModalOpen}
              onClose={() => setPartnerModalOpen(false)}
            />
          )}

          {orderModalOpen && (
            <EarlyAccessModal
              isOpen={orderModalOpen}
              onClose={() => setOrderModalOpen(false)}
            />
          )}
        </Suspense>
      </div>
    </MotionConfig>
  );
};
