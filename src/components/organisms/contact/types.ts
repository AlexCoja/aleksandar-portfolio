import type { RefObject } from 'react';

export type ContactProps = {
  prompt: string;
  cta: string;
  email: string;
  linkedin: string;
  github?: string;
  cv: string;
  name: string;
};

export type MagneticCtaRefs = {
  root: RefObject<HTMLElement | null>;
  cta: RefObject<HTMLAnchorElement | null>;
  arrow: RefObject<HTMLElement | null>;
};
