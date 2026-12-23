import type { RefObject } from 'react';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';
import { CURSOR_CLASS, INTERACTIVE_SELECTOR } from '../constants';

/** A cursor dot that grows over links. Fine pointers only. */
export const useCursor = (dot: RefObject<HTMLDivElement | null>) => {
  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add(`${motionQueries.finePointer} and ${motionQueries.motion}`, () => {
      const el = dot.current;
      if (!el) return;
      document.documentElement.classList.add(CURSOR_CLASS);

      const x = gsap.quickTo(el, 'x', { duration: 0.35, ease: 'power3' });
      const y = gsap.quickTo(el, 'y', { duration: 0.35, ease: 'power3' });
      let visible = false;

      const onMove = (e: PointerEvent) => {
        if (!visible) {
          visible = true;
          gsap.set(el, { x: e.clientX, y: e.clientY });
          gsap.to(el, { opacity: 1, duration: 0.3 });
        }
        x(e.clientX);
        y(e.clientY);
      };
      const onOver = (e: PointerEvent) => {
        const target = e.target instanceof Element ? e.target.closest(INTERACTIVE_SELECTOR) : null;
        gsap.to(el, {
          scale: target ? 5 : 1,
          // See-through while large, so it never hides the text below it.
          opacity: target ? 0.25 : 1,
          duration: 0.5,
          ease: 'expo.out',
        });
      };
      const onLeaveWindow = () => {
        visible = false;
        gsap.to(el, { opacity: 0, duration: 0.3 });
      };

      window.addEventListener('pointermove', onMove);
      window.addEventListener('pointerover', onOver);
      document.documentElement.addEventListener('pointerleave', onLeaveWindow);

      return () => {
        document.documentElement.classList.remove(CURSOR_CLASS);
        window.removeEventListener('pointermove', onMove);
        window.removeEventListener('pointerover', onOver);
        document.documentElement.removeEventListener('pointerleave', onLeaveWindow);
      };
    });
  });
};
