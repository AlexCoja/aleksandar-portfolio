import type { ColorToken } from '@/styles/theme';

/** Enough square tiles to cover the screen at every column count in styles.ts. */
export const TILE_COUNT = 30;

/** Repeats across the grid, so neighbors never share a color. */
export const TILE_COLORS: ColorToken[] = [
  'cream',
  'yellow300',
  'yellow',
  'yellow100',
  'white',
  'yellow',
  'yellow200',
];
