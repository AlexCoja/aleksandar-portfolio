import type { Shape } from '@/types/shapes';
import { leafRadius, rect } from '@/utils/shapes';

export const ARROW_SIZE = { width: 168, height: 168 };

export const ARROW_ART: Shape[] = [
  rect(0, 0, 168, 168, 'ink', leafRadius(84)),
  // Arrow outline: shaft and head, 14px thick.
  {
    kind: 'path',
    d: 'M66 49 H119 V102 H105 V73 L61 117 L51 107 L95 63 H66 Z',
    fill: 'yellow',
    motion: 'launch',
  },
];
