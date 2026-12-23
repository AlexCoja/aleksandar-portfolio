import type { ColorToken } from '@/styles/theme';
import type { CycleStage } from '@/types/content';

/** Same colors as the arcs in CycleRing, so the list works as its legend. */
export const STAGE_COLORS: Record<CycleStage, ColorToken> = {
  requirements: 'yellow100',
  design: 'yellow200',
  frontend: 'yellow',
  backend: 'yellow300',
  management: 'ink',
  leadership: 'ink',
};

/** End of an arc's drawing. GSAP rounds to whole pixels by default, which makes arcs snap on. */
export const DRAWN = { strokeDashoffset: 0, autoRound: false };
