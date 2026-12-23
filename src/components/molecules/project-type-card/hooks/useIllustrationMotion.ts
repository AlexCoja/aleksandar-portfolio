import type { RefObject } from 'react';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';

/**
 * Plays the card's illustration when the card comes to the front. Every move starts and ends
 * on the finished drawing, so a card that is already visible never blinks.
 */
export const useIllustrationMotion = (root: RefObject<HTMLElement | null>, active: boolean) => {
  useGSAP(
    () => {
      if (!active) return;
      const find = (motion: string) =>
        gsap.utils.toArray<SVGElement>(`[data-motion="${motion}"]`, root.current);
      const mm = gsap.matchMedia();

      mm.add(motionQueries.motion, () => {
        const timeline = gsap.timeline({
          scrollTrigger: { trigger: root.current, start: 'top 75%' },
        });
        const play = (motion: string, vars: gsap.TweenVars) => {
          const shapes = find(motion);
          if (shapes.length) timeline.to(shapes, vars, 0);
        };

        play('bar', {
          keyframes: { scaleY: [1, 0.25, 1], easeEach: 'power2.inOut' },
          transformOrigin: '50% 100%',
          duration: 1.1,
          stagger: 0.06,
        });
        play('turn', {
          rotation: '+=90',
          transformOrigin: '50% 50%',
          duration: 1,
          ease: 'expo.inOut',
          stagger: 0.08,
        });
        play('rise', {
          keyframes: { y: [0, 26, 0], easeEach: 'power2.inOut' },
          duration: 1.1,
          stagger: 0.12,
        });
        play('nudge', {
          keyframes: { x: [0, -36, 0], easeEach: 'power2.inOut' },
          duration: 1.4,
        });
        play('pop', {
          keyframes: { scale: [1, 0.88, 1], easeEach: 'power2.inOut' },
          transformOrigin: '50% 50%',
          duration: 0.8,
          stagger: 0.15,
        });
      });
    },
    { scope: root, dependencies: [active] },
  );
};
