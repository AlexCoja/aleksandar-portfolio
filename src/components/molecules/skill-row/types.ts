import type { SkillGroup } from '@/types/content';

export type SkillRowProps = SkillGroup & {
  /** Skills to highlight. */
  core: string[];
};
