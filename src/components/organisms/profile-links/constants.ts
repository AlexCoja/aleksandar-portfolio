import type { ColorToken } from '@/styles/theme';
import type { Shape } from '@/types/shapes';
import { leafRadius, rect } from '@/utils/shapes';

export const CV_SIZE = { width: 260, height: 368 };

const TIMELINE: ColorToken[] = ['yellow100', 'yellow200', 'yellow', 'ink'];

/** A small drawing of the CV's first page. */
export const CV_ART: Shape[] = [
  rect(0, 0, 260, 368, 'white'),
  rect(0, 0, 260, 78, 'yellow300'),
  rect(18, 16, 110, 16, 'ink', 3),
  rect(18, 38, 78, 16, 'ink', 3),
  rect(186, 10, 56, 56, 'cream', leafRadius(26)),
  rect(0, 78, 260, 14, 'ink'),
  ...[224, 210, 170].map((width, i) => rect(18, 108 + i * 12, width, 5, 'muted', 2.5)),
  ...TIMELINE.map((color, i) => rect(18 + i * 57, 156, 54, 14, color)),
  rect(18, 186, 224, 164, 'cream', leafRadius(28)),
  ...[0, 1, 2, 3, 4, 5].flatMap((row) => [
    rect(32, 206 + row * 22, 34, 6, 'ink', 3),
    ...[0, 1, 2].map((i) => rect(82 + i * 48, 203 + row * 22, 42, 12, 'white', 6)),
  ]),
];

export const TILES_SIZE = { width: 248, height: 248 };

export const TILES_ART: Shape[] = [
  rect(0, 0, 124, 124, 'yellow', leafRadius(62), 'turn'),
  rect(124, 0, 124, 124, 'ink', leafRadius(62, true), 'turn'),
  rect(0, 124, 124, 124, 'white', leafRadius(62, true), 'turn'),
  rect(124, 124, 124, 124, 'yellow300', leafRadius(62), 'turn'),
];
