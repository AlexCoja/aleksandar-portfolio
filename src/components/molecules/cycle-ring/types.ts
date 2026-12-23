import type { ColorToken } from '@/styles/theme';
import type { CycleStage } from '@/types/content';

export type CycleRingProps = {
  value: string;
  label: string;
};

/** Angles in degrees, clockwise; -90 is the top of the ring. */
export type RingArc = {
  stage: CycleStage;
  label: string;
  color: ColorToken;
  from: number;
  to: number;
};

export type InnerRingArc = RingArc & {
  /** Where the 90° path for the curved label starts. */
  textFrom: number;
};

export type StyledArcProps = { $color: ColorToken };
