'use client';

import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

// Register once, client side. Import GSAP from here so plugins are always registered.
if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger, SplitText, useGSAP);
}

/** Media queries shared by every gsap.matchMedia() call. */
export const motionQueries = {
  motion: '(prefers-reduced-motion: no-preference)',
  reduce: '(prefers-reduced-motion: reduce)',
  belowMd: '(max-width: 767px)',
  md: '(min-width: 768px)',
  lg: '(min-width: 1200px)',
  finePointer: '(hover: hover) and (pointer: fine)',
} as const;

export { gsap, ScrollTrigger, SplitText, useGSAP };
