import type { RefObject } from 'react';
import type { SiteContent } from '@/types/content';

export type ProjectTypesProps = SiteContent['projectTypes'];

export type ProjectSliderOptions = {
  root: RefObject<HTMLElement | null>;
  viewport: RefObject<HTMLDivElement | null>;
  track: RefObject<HTMLUListElement | null>;
  count: number;
};

/** Pointer x and page scroll at the moment a drag starts. */
export type DragStart = { x: number; scroll: number };
