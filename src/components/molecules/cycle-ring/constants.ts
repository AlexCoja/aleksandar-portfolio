import type { InnerRingArc, RingArc } from './types';

export const SIZE = 620;
export const CENTER = SIZE / 2;

/** Radius of the middle of each band, and its thickness. */
export const OUTER = { radius: 251, width: 118 };
export const INNER = { radius: 164, width: 36, textRadius: 158 };

/** Frontend is the main focus and gets the longest arc; backend is a focused scope. */
export const OUTER_ARCS: RingArc[] = [
  { stage: 'requirements', label: 'Requirements', color: 'yellow100', from: -90, to: -15 },
  { stage: 'design', label: 'Design', color: 'yellow200', from: -15, to: 70 },
  { stage: 'frontend', label: 'Frontend', color: 'yellow', from: 70, to: 205 },
  { stage: 'backend', label: 'Backend', color: 'yellow300', from: 205, to: 270 },
];

export const INNER_ARCS: InnerRingArc[] = [
  {
    stage: 'management',
    label: 'Project management',
    color: 'ink',
    from: -90,
    to: 90,
    textFrom: -90,
  },
  { stage: 'leadership', label: 'Leadership', color: 'ink', from: 90, to: 270, textFrom: 180 },
];
