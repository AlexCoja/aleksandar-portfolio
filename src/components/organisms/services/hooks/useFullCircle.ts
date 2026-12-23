import type { RefObject } from 'react';
import { gsap, motionQueries, useGSAP } from '@/lib/gsap';
import { DRAWN } from '../constants';

/**
 * md+: the ring stays in view while scroll draws it one arc at a time, and the matching
 * service lights up in the list. The inner ring comes last and closes the circle.
 * Phones: the same, with the ring pinned above the list, making one full turn on the way.
 * Phones on their side are too low to pin it, so there the ring draws itself once.
 */
export const useFullCircle = (root: RefObject<HTMLElement | null>) => {
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      const { md, tall, motion } = motionQueries;

      mm.add({ md, tall, motion }, (ctx) => {
        if (!ctx.conditions?.motion) return;
        const services = gsap.utils.toArray<HTMLElement>('[data-service]');

        if (!ctx.conditions.md && !ctx.conditions.tall) {
          const timeline = gsap.timeline({
            scrollTrigger: { trigger: '[data-ring]', start: 'top 70%' },
          });
          services.forEach((service) => {
            timeline.fromTo(
              `[data-arc="${service.dataset.service}"]`,
              { strokeDashoffset: 1, autoAlpha: 0 },
              { ...DRAWN, autoAlpha: 1, duration: 0.5, ease: 'power2.inOut' },
              '-=0.15',
            );
          });
          return;
        }

        if (!ctx.conditions.md) {
          const start = 'top 95%';
          const end = 'top 65%';

          services.forEach((service) => {
            const arc = `[data-arc="${service.dataset.service}"]`;
            const [key, text] = service.children;
            gsap
              .timeline({
                defaults: { ease: 'none', duration: 1 },
                scrollTrigger: { trigger: service, start, end, scrub: 0.5 },
              })
              .fromTo(arc, { autoAlpha: 0 }, { autoAlpha: 1, duration: 0.05 }, 0)
              .fromTo(arc, { strokeDashoffset: 1 }, DRAWN, 0)
              .fromTo(
                key!,
                { scale: 0, rotation: -180 },
                { scale: 1, rotation: 0, ease: 'power2.out' },
                0,
              )
              .fromTo(text!, { opacity: 0, y: 40 }, { opacity: 1, y: 0, ease: 'power2.out' }, 0);
          });

          gsap.fromTo(
            '[data-ring] svg',
            { rotation: 0 },
            {
              rotation: 360,
              ease: 'none',
              scrollTrigger: {
                trigger: services[0],
                start,
                endTrigger: services.at(-1),
                end,
                scrub: 0.5,
              },
            },
          );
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
            .fromTo(`[data-arc="${stage}"]`, { strokeDashoffset: 1 }, { ...DRAWN, duration: 1 }, 0)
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
