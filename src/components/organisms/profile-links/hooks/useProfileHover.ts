import type { RefObject } from 'react';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';

/** On hover the CV page lifts and straightens, and the four tiles turn a quarter. */
export const useProfileHover = (root: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${motionQueries.motion} and ${motionQueries.finePointer}`, () => {
        const cleanups = gsap.utils.toArray<HTMLElement>('[data-profile-card]').map((card) => {
          const page = card.querySelector('[data-cv-page]');
          const tiles = card.querySelectorAll('[data-motion="turn"]');
          const hover = gsap.timeline({
            paused: true,
            defaults: { duration: 0.8, ease: 'expo.out' },
          });
          if (page) hover.fromTo(page, { rotate: 6, y: 0 }, { rotate: 0, y: -40 }, 0);
          if (tiles.length) {
            hover.to(tiles, { rotation: 90, transformOrigin: '50% 50%', stagger: 0.05 }, 0);
          }

          const enter = () => hover.play();
          const leave = () => hover.reverse();
          card.addEventListener('mouseenter', enter);
          card.addEventListener('mouseleave', leave);
          return () => {
            card.removeEventListener('mouseenter', enter);
            card.removeEventListener('mouseleave', leave);
          };
        });

        return () => cleanups.forEach((cleanup) => cleanup());
      });
    },
    { scope: root },
  );
};
