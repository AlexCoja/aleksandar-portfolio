import type { HeroTile } from './types';

/** Leaf tiles around the photo, on a 4 × 3 grid. The photo takes columns 3–4 of rows 1–2. */
export const TILES: HeroTile[] = [
  { column: 1, row: 2, color: 'cream', flipped: false, mobile: 1 },
  { column: 2, row: 2, color: 'yellow300', flipped: true },
  { column: 1, row: 3, color: 'yellow200', flipped: true },
  { column: 2, row: 3, color: 'ink', flipped: true, mobile: 2 },
  { column: 3, row: 3, color: 'cream', flipped: false },
  { column: 4, row: 3, color: 'yellow300', flipped: true },
];
