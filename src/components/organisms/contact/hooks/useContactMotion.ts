import { gsap, motionQueries, SplitText, useGSAP } from '@/lib/gsap';
import type { ContactMotionRefs } from '../types';

/**
 * Scroll raises the letters one by one, rolls the arrow tile in and draws the line.
 * Under the cursor or a finger the letters wave and the arrow flies through its tile.
 * With a mouse the tile also leans towards the cursor.
 */
export const useContactMotion = ({ root, cta, arrow }: ContactMotionRefs) => {
  useGSAP(
    () => {
      const link = cta.current;
      const tile = arrow.current;
      if (!link || !tile) return;
      const mm = gsap.matchMedia();
      const { motion, finePointer } = motionQueries;

      mm.add({ motion, finePointer }, (ctx, contextSafe) => {
        if (!ctx.conditions?.motion || !contextSafe) return;
        const listeners = new AbortController();
        const { signal } = listeners;
        const split = SplitText.create('[data-cta-text]', { type: 'chars', aria: 'none' });
        const art = tile.querySelector('svg');
        const glyph = tile.querySelector('[data-motion="launch"]');

        // Out through the top right corner, back in from the bottom left.
        const launch = gsap
          .timeline({ paused: true })
          .to(glyph, { x: 130, y: -130, duration: 0.35, ease: 'power2.in' })
          .set(glyph, { x: -130, y: 130 })
          .to(glyph, { x: 0, y: 0, duration: 0.7, ease: 'expo.out' });
        const fly = () => {
          if (!launch.isActive()) launch.restart();
        };

        gsap
          .timeline({
            defaults: { ease: 'none', duration: 0.5 },
            scrollTrigger: {
              trigger: root.current,
              start: 'top 80%',
              // Just before the end of the page, so it always finishes.
              end: 'bottom bottom+=40',
              scrub: 0.5,
            },
            onComplete: fly,
          })
          .from(
            split.chars,
            { y: () => link.offsetHeight * 0.7, rotation: 14, opacity: 0, stagger: 0.05 },
            0,
          )
          .from(art, { xPercent: 250, rotation: 360, duration: 0.8 }, 0.1)
          .fromTo('[data-contact-bottom]', { '--line': 0 }, { '--line': 1 }, 0.4)
          .from(
            '[data-contact-bottom] li, [data-contact-bottom] p',
            { y: 20, opacity: 0, duration: 0.3, stagger: 0.05 },
            0.5,
          );

        const wave = contextSafe(() => {
          gsap.to(split.chars, {
            keyframes: { yPercent: [0, -14, 0], ease: 'sine.inOut' },
            duration: 0.7,
            stagger: 0.04,
            overwrite: 'auto',
          });
        });
        link.addEventListener(
          'pointerenter',
          () => {
            wave();
            fly();
          },
          { signal },
        );

        if (ctx.conditions.finePointer) {
          const x = gsap.quickTo(tile, 'x', { duration: 0.8, ease: 'power3' });
          const y = gsap.quickTo(tile, 'y', { duration: 0.8, ease: 'power3' });
          // Measured from the link, which stays still, so the tile never chases itself.
          link.addEventListener(
            'mousemove',
            (e) => {
              const bounds = link.getBoundingClientRect();
              x((e.clientX - (bounds.right - tile.offsetWidth / 2)) * 0.12);
              y((e.clientY - (bounds.top + bounds.height / 2)) * 0.25);
            },
            { signal },
          );
          link.addEventListener(
            'mouseleave',
            () => {
              x(0);
              y(0);
            },
            { signal },
          );
        }

        return () => {
          listeners.abort();
          split.revert();
        };
      });
    },
    { scope: root },
  );
};
