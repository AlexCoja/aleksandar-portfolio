import type { RefObject } from 'react';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';

/**
 * Scroll slides the CV page up out of its card and turns the four tiles into place.
 * The page lifts and straightens under the cursor or a finger, and leans towards the cursor.
 * Each tile turns a quarter when it is touched.
 */
export const useProfileMotion = (root: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(motionQueries.motion, (_, contextSafe) => {
        const page = root.current?.querySelector<HTMLElement>('[data-cv-page]');
        const sheet = root.current?.querySelector<HTMLElement>('[data-cv-sheet]');
        const tiles = root.current?.querySelector<HTMLElement>('[data-tiles]');
        const cvCard = page?.parentElement;
        const tilesCard = tiles?.parentElement;
        if (!contextSafe || !page || !sheet || !tiles || !cvCard || !tilesCard) return;

        const listeners = new AbortController();
        const { signal } = listeners;
        const onScroll = (trigger: HTMLElement) => ({
          trigger,
          start: 'top 70%',
          end: 'bottom 90%',
          scrub: 0.5,
        });

        gsap.fromTo(
          page,
          { yPercent: 50, rotation: 24 },
          { yPercent: 0, rotation: 6, ease: 'none', scrollTrigger: onScroll(cvCard) },
        );

        const lift = gsap
          .timeline({ paused: true })
          .to(sheet, { rotation: -6, y: -40, duration: 0.8, ease: 'expo.out' });
        const lower = gsap.delayedCall(0, () => lift.reverse()).pause();
        const leanX = gsap.quickTo(sheet, 'rotationX', { duration: 0.6, ease: 'power3' });
        const leanY = gsap.quickTo(sheet, 'rotationY', { duration: 0.6, ease: 'power3' });
        gsap.set(sheet, { transformPerspective: 900 });

        cvCard.addEventListener(
          'pointerenter',
          () => {
            lower.pause();
            lift.play();
          },
          { signal },
        );
        cvCard.addEventListener(
          'pointermove',
          (e) => {
            if (e.pointerType !== 'mouse') return;
            const bounds = cvCard.getBoundingClientRect();
            leanX(((e.clientY - bounds.top) / bounds.height - 0.5) * -16);
            leanY(((e.clientX - bounds.left) / bounds.width - 0.5) * 16);
          },
          { signal },
        );
        cvCard.addEventListener(
          'pointerleave',
          (e) => {
            leanX(0);
            leanY(0);
            // A tap ends at once, so the page stays up long enough to be seen.
            lower.delay(e.pointerType === 'mouse' ? 0 : 0.7).restart(true);
          },
          { signal },
        );

        const turns = gsap.utils.toArray<SVGElement>('[data-motion="turn"]', tiles).map((tile) => {
          let quarters = 0;
          const turn = contextSafe((delay = 0) => {
            quarters += 1;
            gsap.to(tile, {
              rotation: quarters * 90,
              transformOrigin: '50% 50%',
              duration: 0.8,
              delay,
              ease: 'expo.out',
            });
          });
          tile.addEventListener('pointerenter', () => turn(), { signal });
          return turn;
        });
        const turnAll = () => turns.forEach((turn, i) => turn(i * 0.06));

        gsap.fromTo(
          tiles,
          { rotation: -90, scale: 0.4 },
          {
            rotation: 0,
            scale: 1,
            ease: 'none',
            scrollTrigger: { ...onScroll(tilesCard), onLeave: turnAll },
          },
        );
        tilesCard.addEventListener(
          'pointerenter',
          (e) => {
            if (e.pointerType === 'mouse') turnAll();
          },
          { signal },
        );

        return () => listeners.abort();
      });
    },
    { scope: root },
  );
};
