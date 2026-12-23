import type { RefObject } from 'react';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';

/**
 * Bars grow from the left to their number of years; skill chips pop in row by row.
 * Each one follows the scroll from its own place on screen, so none of it plays unseen,
 * and it runs backwards on the way up.
 */
export const useTechnologiesReveal = (root: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(motionQueries.motion, () => {
        gsap.utils.toArray<HTMLElement>('[data-bar]').forEach((bar) => {
          // Clipped instead of scaled, so the text keeps its shape.
          gsap.fromTo(
            bar,
            { clipPath: 'inset(0% 100% 0% 0%)' },
            {
              clipPath: 'inset(0% 0% 0% 0%)',
              ease: 'power2.out',
              scrollTrigger: { trigger: bar, start: 'top 95%', end: 'top 60%', scrub: 0.5 },
            },
          );
        });

        gsap.utils.toArray<HTMLElement>('[data-skill-row]').forEach((row) => {
          gsap.fromTo(
            row.querySelectorAll('[data-skill]'),
            { scale: 0.6, autoAlpha: 0 },
            {
              scale: 1,
              autoAlpha: 1,
              ease: 'back.out(1.6)',
              stagger: 0.15,
              scrollTrigger: { trigger: row, start: 'top 95%', end: 'bottom 75%', scrub: 0.5 },
            },
          );
        });
      });
    },
    { scope: root },
  );
};
