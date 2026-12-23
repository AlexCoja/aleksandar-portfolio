import { gsap, motionQueries, SplitText, useGSAP } from '@/lib/gsap';
import type { MagneticCtaRefs } from '../types';

/** The letters wave when the cursor enters the CTA, and the arrow tile leans towards it. */
export const useMagneticCta = ({ root, cta, arrow }: MagneticCtaRefs) => {
  useGSAP(
    () => {
      const link = cta.current;
      const tile = arrow.current;
      if (!link || !tile) return;
      const mm = gsap.matchMedia();

      mm.add(`${motionQueries.motion} and ${motionQueries.finePointer}`, () => {
        const split = SplitText.create('[data-cta-text]', { type: 'chars', aria: 'none' });
        const x = gsap.quickTo(tile, 'x', { duration: 0.8, ease: 'power3' });
        const y = gsap.quickTo(tile, 'y', { duration: 0.8, ease: 'power3' });

        const wave = () =>
          gsap.to(split.chars, {
            keyframes: { yPercent: [0, -14, 0], ease: 'sine.inOut' },
            duration: 0.7,
            stagger: 0.04,
            overwrite: true,
          });

        // Measured from the link, which stays still, so the tile never chases itself.
        const onMove = (e: MouseEvent) => {
          const bounds = link.getBoundingClientRect();
          x((e.clientX - (bounds.right - tile.offsetWidth / 2)) * 0.12);
          y((e.clientY - (bounds.top + bounds.height / 2)) * 0.25);
        };
        const onLeave = () => {
          x(0);
          y(0);
        };

        link.addEventListener('mouseenter', wave);
        link.addEventListener('mousemove', onMove);
        link.addEventListener('mouseleave', onLeave);

        return () => {
          link.removeEventListener('mouseenter', wave);
          link.removeEventListener('mousemove', onMove);
          link.removeEventListener('mouseleave', onLeave);
          split.revert();
        };
      });
    },
    { scope: root },
  );
};
