import { useLenis } from 'lenis/react';
import { useEffect, type RefObject } from 'react';
import { useIntro } from '@/hooks/useIntro';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';

/**
 * Leaf tiles fill the screen one by one, then turn a quarter and shrink away to show the hero.
 * The rest of the intro (header, hero) starts as the tiles open.
 */
export const useLoader = (root: RefObject<HTMLDivElement | null>) => {
  const { done, complete } = useIntro();
  const lenis = useLenis();

  // Start at the top and hold scrolling until the page is revealed.
  useEffect(() => {
    history.scrollRestoration = 'manual';
    window.scrollTo(0, 0);
  }, []);

  useEffect(() => {
    if (done) lenis?.start();
    else lenis?.stop();
  }, [lenis, done]);

  useGSAP(
    () => {
      const finish = () => gsap.set(root.current, { display: 'none' });
      const mm = gsap.matchMedia();

      mm.add(motionQueries.motion, () => {
        const each = { grid: 'auto', from: 'start', amount: 0.5 } as const;
        gsap
          .timeline({ onComplete: finish })
          .from('[data-loader-tile]', {
            scale: 0,
            rotate: -90,
            duration: 0.7,
            ease: 'expo.out',
            stagger: each,
          })
          .call(complete, [], '+=0.1')
          .to(root.current, { backgroundColor: 'rgba(22, 24, 29, 0)', duration: 0.4 }, '<')
          .to(
            '[data-loader-tile]',
            { scale: 0, rotate: 90, duration: 0.7, ease: 'expo.in', stagger: each },
            '<',
          );
      });

      mm.add(motionQueries.reduce, () => {
        complete();
        gsap.to(root.current, { autoAlpha: 0, duration: 0.3, onComplete: finish });
      });
    },
    // Runs once: a second run would record half-grown tiles as their final size.
    { scope: root },
  );
};
