import type { ColorToken } from '@/styles/theme';

export type ExperienceBarProps = {
  name: string;
  label: string;
  /** Length relative to the longest bar, 0 to 1. */
  share: number;
  color: ColorToken;
  /** White text, for dark bars. */
  inverted?: boolean;
};

export type StyledBarProps = { $share: number; $color: ColorToken; $inverted: boolean };
