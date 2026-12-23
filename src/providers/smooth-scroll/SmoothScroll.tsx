'use client';

import { ReactLenis, useLenis } from 'lenis/react';
import { ScrollTrigger } from '@/lib/gsap';
import { LENIS_OPTIONS } from './constants';
import { useLenisTicker } from './hooks/useLenisTicker';
import type { SmoothScrollProps } from './types';

/** Keeps ScrollTrigger in step with Lenis' smoothed scroll position. */
const ScrollTriggerSync = () => {
  useLenis(() => ScrollTrigger.update());
  return null;
};

/**
 * Lenis smooth scroll (motion spec "global"), driven by GSAP's ticker so
 * Lenis and every ScrollTrigger animation update on the same frame.
 */
export const SmoothScroll = ({ children }: SmoothScrollProps) => {
  const lenisRef = useLenisTicker();

  return (
    <ReactLenis root ref={lenisRef} options={LENIS_OPTIONS}>
      <ScrollTriggerSync />
      {children}
    </ReactLenis>
  );
};
