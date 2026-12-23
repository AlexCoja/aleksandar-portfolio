import type { RefObject } from 'react';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';

/** Bars grow from the left to their number of years; skill chips pop in row by row. */
export const useTechnologiesReveal = (root: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(motionQueries.motion, () => {
        // Clipped instead of scaled, so the text keeps its shape.
        gsap.fromTo(
          '[data-bar]',
          { clipPath: 'inset(0% 100% 0% 0%)' },
          {
            clipPath: 'inset(0% 0% 0% 0%)',
            duration: 1.3,
            ease: 'expo.inOut',
            stagger: 0.1,
            scrollTrigger: { trigger: '[data-bars]', start: 'top 80%' },
          },
        );

        gsap.utils.toArray<HTMLElement>('[data-skill-row]').forEach((row) => {
          gsap.from(row.querySelectorAll('[data-skill]'), {
            scale: 0.6,
            autoAlpha: 0,
            duration: 0.6,
            ease: 'back.out(1.6)',
            stagger: 0.03,
            scrollTrigger: { trigger: row, start: 'top 88%' },
          });
        });
      });
    },
    { scope: root },
  );
};
