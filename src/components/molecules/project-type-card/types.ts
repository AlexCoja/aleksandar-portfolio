import type { ColorToken } from '@/styles/theme';
import type { ProjectType } from '@/types/content';
import type { Shape } from '@/types/shapes';

export type ProjectTypeCardProps = {
  project: ProjectType;
  /** The card in front; its illustration plays when it gets there. */
  active: boolean;
};

export type Illustration = { background: ColorToken; shapes: Shape[] };

export type StyledIllustrationProps = { $background: ColorToken };
