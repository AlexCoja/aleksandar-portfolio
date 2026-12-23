import type { RefObject } from 'react';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';

/**
 * md+: the ring stays in view while scroll draws it one arc at a time, and the matching
 * service lights up in the list. The inner ring comes last and closes the circle.
 * Mobile: the ring sits above the list and draws itself once.
 */
export const useFullCircle = (root: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add({ md: motionQueries.md, motion: motionQueries.motion }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const services = gsap.utils.toArray<HTMLElement>('[data-service]');

        if (!ctx.conditions.md) {
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: '[data-ring]', start: 'top 70%' },
          });
          services.forEach((service) => {
            timeline.fromTo(
              `[data-arc="${service.dataset.service}"]`,
              { strokeDashoffset: 1, autoAlpha: 0 },
              { strokeDashoffset: 0, autoAlpha: 1, duration: 0.5, ease: 'power2.inOut' },
              '-=0.15',
            );
          });
          return;
        }

        services.forEach((service) => {
          const stage = service.dataset.service;
          gsap
            .timeline({
              defaults: { ease: 'none' },
              scrollTrigger: { trigger: service, start: 'top 80%', end: 'top 50%', scrub: 0.5 },
            })
            .fromTo(service, { opacity: 0.2 }, { opacity: 1, duration: 0.5 }, 0)
            .fromTo(`[data-arc="${stage}"]`, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0)
            .fromTo(
              `[data-arc="${stage}"]`,
              { strokeDashoffset: 1 },
              { strokeDashoffset: 0, duration: 1 },
              0,
            )
            .fromTo(
              `[data-arc-label="${stage}"]`,
              { opacity: 0 },
              { opacity: 1, duration: 0.3 },
              0.7,
            );
        });
      });
    },
    { scope: root },
  );
};
