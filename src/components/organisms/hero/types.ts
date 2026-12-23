import type { ColorToken } from '@/styles/theme';
import type { Fact } from '@/types/content';

export type HeroProps = {
  name: { first: string; last: string };
  fullName: string;
  role: string;
  photo: string;
  statement: string;
  facts: Fact[];
};

export type HeroTile = {
  column: number;
  row: number;
  color: ColorToken;
  flipped: boolean;
  /** Row in the first column on mobile. Tiles without it are desktop only. */
  mobile?: number;
};

export type StyledCellProps = { $column: number; $row: number; $mobile?: number };

export type StyledTileProps = { $color: ColorToken; $flipped: boolean };

export type StyledFactProps = { $desktopOnly: boolean };
