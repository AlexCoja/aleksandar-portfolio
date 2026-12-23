import { useLenis } from 'lenis/react';
import { useCallback, useRef, useState } from 'react';
import { gsap, motionQueries, useGSAP, type ScrollTrigger } from '@/lib/gsap';
import type { ProjectSliderOptions } from '../types';

/**
 * md+: the section pins and vertical scroll drives the track's x (scrubbed);
 * cards scale 0.92 → 1 as they come in, and prev/next move the page scroll.
 * Mobile and reduced motion: a native carousel with snap points, nothing pins.
 */
export const useProjectSlider = ({ root, viewport, track, count }: ProjectSliderOptions) => {
  const trigger = useRef<ScrollTrigger | null>(null);
  const [active, setActive] = useState(0);
  const lenis = useLenis();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(`${motionQueries.md} and ${motionQueries.motion}`, () => {
        const trackEl = track.current;
        const viewportEl = viewport.current;
        if (!trackEl || !viewportEl) return;

        const distance = () => Math.max(0, trackEl.offsetWidth - viewportEl.clientWidth);

        const slide = gsap.to(trackEl, {
          x: () => -distance(),
          ease: 'none',
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: () => `+=${distance()}`,
            pin: true,
            scrub: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => setActive(Math.round(self.progress * (count - 1))),
          },
        });
        trigger.current = slide.scrollTrigger ?? null;

        gsap.utils.toArray<HTMLElement>('[data-slide]', trackEl).forEach((el, i) => {
          if (i === 0) return;
          gsap.fromTo(
            el,
            { scale: 0.92 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: el,
                containerAnimation: slide,
                start: 'left right',
                end: 'right right',
                scrub: true,
              },
            },
          );
        });

        return () => {
          trigger.current = null;
        };
      });

      // Native carousel: follow its scroll position for the counter.
      mm.add(`${motionQueries.belowMd}, ${motionQueries.reduce}`, () => {
        const viewportEl = viewport.current;
        if (!viewportEl) return;
        const onScroll = () => {
          const distance = viewportEl.scrollWidth - viewportEl.clientWidth;
          setActive(Math.round((viewportEl.scrollLeft / Math.max(1, distance)) * (count - 1)));
        };
        viewportEl.addEventListener('scroll', onScroll, { passive: true });
        return () => viewportEl.removeEventListener('scroll', onScroll);
      });
    },
    { scope: root, dependencies: [count] },
  );

  /** Bring slide i to the front: by page scroll while pinned, else inside the carousel. */
  const goTo = useCallback(
    (i: number) => {
      const st = trigger.current;
      if (!st) {
        const viewportEl = viewport.current;
        if (!viewportEl) return;
        const distance = viewportEl.scrollWidth - viewportEl.clientWidth;
        viewportEl.scrollTo({ left: (distance * i) / Math.max(1, count - 1) });
        return;
      }
      const target = st.start + ((st.end - st.start) * i) / Math.max(1, count - 1);
      if (lenis) lenis.scrollTo(target, { duration: 1.2 });
      else window.scrollTo({ top: target, behavior: 'smooth' });
    },
    [count, lenis, viewport],
  );

  return { active, goTo, trigger };
};
