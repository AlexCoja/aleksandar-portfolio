import { useEffect, useRef, type RefObject } from 'react';
import { useIntro } from '@/hooks/useIntro';
import { gsap, motionQueries, SplitText, useGSAP } from '@/lib/gsap';

/**
 * The name rises letter by letter out of a mask while the tiles rotate into place around the
 * photo, once the loader opens. On scroll the leaves turn a quarter (scrubbed).
 */
export const useHeroMotion = (root: RefObject<HTMLElement | null>) => {
  const intro = useRef<gsap.core.Timeline | null>(null);
  const { done } = useIntro();
  const doneRef = useRef(done);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(motionQueries.motion, () => {
        const split = SplitText.create('[data-hero-line]', { type: 'chars', aria: 'none' });

        intro.current = gsap
          .timeline({ paused: true })
          .from(split.chars, { yPercent: 125, duration: 1.3, ease: 'expo.out', stagger: 0.03 })
          .from(
            '[data-hero-tile]',
            { scale: 0, rotate: -90, duration: 1.2, ease: 'expo.out', stagger: 0.07 },
            0.15,
          )
          .from(
            '[data-hero-meta]',
            { autoAlpha: 0, y: 24, duration: 1, ease: 'expo.out', stagger: 0.08 },
            0.45,
          );

        gsap.to('[data-hero-leaf]', {
          rotate: 90,
          ease: 'none',
          stagger: 0.04,
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });

        // Rebuilt after the loader already finished (e.g. a remount): play straight away.
        if (doneRef.current) intro.current.play();

        return () => {
          intro.current = null;
          split.revert();
        };
      });
    },
    { scope: root },
  );

  useEffect(() => {
    doneRef.current = done;
    if (done) intro.current?.play();
  }, [done]);
};
