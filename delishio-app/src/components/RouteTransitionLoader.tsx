'use client';

import React, { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { AnimatePresence } from 'framer-motion';
import { DelishioLoader } from '@/components/DelishioLoader';

export const RouteTransitionLoader: React.FC = () => {
  const pathname = usePathname();
  const [visible, setVisible] = useState(false);

  const pendingPathRef = useRef<string | null>(null);
  const showTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const failsafeTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const clearTimers = () => {
    if (showTimerRef.current) {
      clearTimeout(showTimerRef.current);
      showTimerRef.current = null;
    }
    if (failsafeTimerRef.current) {
      clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = null;
    }
  };

  // Pre-warm loader rider illustration in browser memory so loader never flashes blank
  useEffect(() => {
    const img = new window.Image();
    img.src = '/images/delishio-loader-art.jpg';
  }, []);

  // Intercept clicks on internal links AND programmatic delishio:navigate events
  useEffect(() => {
    const beginPendingNavigation = (targetPath: string) => {
      if (!targetPath || targetPath === pathname) return;
      pendingPathRef.current = targetPath;
      clearTimers();

      // Only display loader if transition/images take longer than 120ms (avoids flicker on instant cache hits)
      showTimerRef.current = setTimeout(() => {
        setVisible(true);
      }, 120);

      // Safety cap so slow network/broken assets can never lock navigation
      failsafeTimerRef.current = setTimeout(() => {
        pendingPathRef.current = null;
        setVisible(false);
      }, 2200);
    };

    const handleClick = (e: MouseEvent) => {
      if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) {
        return;
      }
      const target = e.target as HTMLElement | null;
      const anchor = target?.closest('a[href]') as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute('href');
      if (!href || !href.startsWith('/') || href.startsWith('//') || anchor.target === '_blank') {
        return;
      }
      beginPendingNavigation(href);
    };

    const handleCustomNavigate = (e: Event) => {
      const detail = (e as CustomEvent<string>).detail;
      if (typeof detail === 'string') {
        beginPendingNavigation(detail);
      }
    };

    document.addEventListener('click', handleClick, true);
    window.addEventListener('delishio:navigate', handleCustomNavigate);
    return () => {
      document.removeEventListener('click', handleClick, true);
      window.removeEventListener('delishio:navigate', handleCustomNavigate);
    };
  }, [pathname]);

  // When route finishes changing, wait briefly for critical images to decode before dismissing
  useEffect(() => {
    if (!pendingPathRef.current && !visible) return;
    pendingPathRef.current = null;

    const finishWhenImagesReady = () => {
      const imgs = Array.from(document.querySelectorAll('img')).filter(
        (img) => !img.complete && img.loading !== 'lazy'
      );

      if (imgs.length === 0) {
        clearTimers();
        setVisible(false);
        return;
      }

      let remaining = imgs.length;
      const onDone = () => {
        remaining -= 1;
        if (remaining <= 0) {
          clearTimers();
          setVisible(false);
        }
      };

      imgs.forEach((img) => {
        img.addEventListener('load', onDone, { once: true });
        img.addEventListener('error', onDone, { once: true });
      });

      // Cap image-wait to 1400ms max
      if (failsafeTimerRef.current) clearTimeout(failsafeTimerRef.current);
      failsafeTimerRef.current = setTimeout(() => {
        clearTimers();
        setVisible(false);
      }, 1400);
    };

    // Wait 1 animation frame so new route DOM images are mounted
    const raf = requestAnimationFrame(finishWhenImagesReady);
    return () => cancelAnimationFrame(raf);
  }, [pathname, visible]);

  useEffect(() => {
    return () => clearTimers();
  }, []);

  return (
    <AnimatePresence>
      {visible && <DelishioLoader />}
    </AnimatePresence>
  );
};
