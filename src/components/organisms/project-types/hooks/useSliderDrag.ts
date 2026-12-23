import { useLenis } from 'lenis/react';
import { useRef, type PointerEvent, type RefObject } from 'react';
import { gsap, type ScrollTrigger } from '@/lib/gsap';
import type { DragStart } from '../types';

/** Mouse drag for the pinned slider: dragging moves the page scroll, which moves the track. */
export const useSliderDrag = (trigger: RefObject<ScrollTrigger | null>) => {
  const drag = useRef<DragStart | null>(null);
  const lenis = useLenis();

  const startDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!trigger.current || e.pointerType !== 'mouse') return;
    drag.current = { x: e.clientX, scroll: window.scrollY };
    e.currentTarget.setPointerCapture(e.pointerId);
    e.currentTarget.dataset.dragging = 'true';
  };

  const moveDrag = (e: PointerEvent<HTMLDivElement>) => {
    const start = drag.current;
    const st = trigger.current;
    if (!start || !st) return;
    // The pin maps 1px of track movement to 1px of page scroll, so a drag maps 1:1.
    const target = gsap.utils.clamp(st.start, st.end, start.scroll - (e.clientX - start.x));
    if (lenis) lenis.scrollTo(target, { immediate: true });
    else window.scrollTo(0, target);
  };

  const endDrag = (e: PointerEvent<HTMLDivElement>) => {
    if (!drag.current) return;
    drag.current = null;
    e.currentTarget.dataset.dragging = 'false';
  };

  return { startDrag, moveDrag, endDrag };
};
