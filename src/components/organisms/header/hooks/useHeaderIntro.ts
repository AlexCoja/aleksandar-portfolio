import type { RefObject } from 'react';
import { useIntro } from '@/hooks/useIntro';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';

/** The top bar fades in once the loader is done. */
export const useHeaderIntro = (root: RefObject<HTMLElement | null>) => {
  const { done } = useIntro();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(motionQueries.motion, () => {
        if (!done) {
          gsap.set(root.current, { autoAlpha: 0, y: -12 });
          return;
        }
        gsap.to(root.current, {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          delay: 0.5,
          ease: 'expo.out',
          // A leftover transform would trap the fixed mobile menu inside the header.
          clearProps: 'transform',
        });
      });
    },
    { scope: root, dependencies: [done] },
  );
};
