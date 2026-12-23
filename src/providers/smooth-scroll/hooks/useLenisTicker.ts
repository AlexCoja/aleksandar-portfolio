import type { LenisRef } from 'lenis/react';
import { useEffect, useRef } from 'react';
import { gsap, motionQueries } from '@/lib/gsap';

/**
 * Runs Lenis on GSAP's ticker, and turns wheel smoothing off for reduced motion.
 * Returns the ref to pass to <ReactLenis>.
 */
export const useLenisTicker = () => {
  const lenisRef = useRef<LenisRef>(null);

  useEffect(() => {
    const raf = (time: number) => lenisRef.current?.lenis?.raf(time * 1000);
    gsap.ticker.add(raf);
    gsap.ticker.lagSmoothing(0);

    const lenis = lenisRef.current?.lenis;
    if (lenis && window.matchMedia(motionQueries.reduce).matches) {
      lenis.options.smoothWheel = false;
    }

    return () => gsap.ticker.remove(raf);
  }, []);

  return lenisRef;
};
