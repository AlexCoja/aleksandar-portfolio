import type { ColorToken } from '@/styles/theme';
import type { ProjectTypeKey } from '@/types/content';
import type { Shape } from '@/types/shapes';
import { circle, group, leafRadius, rect } from '@/utils/shapes';
import type { Illustration } from './types';

/** Drawing size, as in Figma. */
export const ART_WIDTH = 572;
export const ART_HEIGHT = 320;

const WINDOW_RADIUS = 16;
const BAR_HEIGHTS = [60, 92, 74, 118, 98, 136, 112];

const barColor = (index: number): ColorToken => {
  if (index === 5) return 'ink';
  return index % 2 ? 'yellow300' : 'yellow';
};

const webApps: Shape[] = [
  group(72, 48, [
    rect(0, 0, 428, 280, 'white', [WINDOW_RADIUS, WINDOW_RADIUS, 0, 0]),
    rect(0, 0, 96, 280, 'ink', [WINDOW_RADIUS, 0, 0, 0]),
    ...[0, 1, 2, 3, 4].map((i) =>
      rect(20, 28 + i * 30, i === 1 ? 56 : 44, 8, i === 1 ? 'yellow' : 'muted', 4),
    ),
    rect(120, 28, 120, 14, 'ink', 7),
    ...[0, 1, 2].flatMap((i) => [
      rect(120 + i * 98, 62, 86, 56, i === 0 ? 'yellow200' : 'cream', leafRadius(16)),
      rect(132 + i * 98, 76, 34, 10, 'ink', 5),
      rect(132 + i * 98, 94, 50, 6, 'muted', 3),
    ]),
    ...BAR_HEIGHTS.map((h, i) =>
      rect(120 + i * 41, 290 - h, 30, h, barColor(i), [10, 0, 0, 0], 'bar'),
    ),
  ]),
];

const ROLES: { name: string; fill: ColorToken }[] = [
  { name: 'Admin', fill: 'yellow' },
  { name: 'Manager', fill: 'yellow200' },
  { name: 'Sales', fill: 'cream' },
];

/** Cards per stage of the CRM pipeline, from new lead to won. */
const PIPELINE: { cards: number; fill: ColorToken }[] = [
  { cards: 3, fill: 'yellow100' },
  { cards: 2, fill: 'yellow300' },
  { cards: 1, fill: 'yellow' },
];

const enterprise: Shape[] = [
  // Every role connects to the same platform.
  rect(182, 84, 4, 152, 'yellow'),
  rect(182, 158, 30, 4, 'yellow'),
  ...ROLES.flatMap(({ name, fill }, i) => [
    rect(164, 84 + i * 74, 20, 4, 'yellow'),
    group(
      32,
      58 + i * 74,
      [
        rect(0, 0, 134, 56, fill, leafRadius(20)),
        circle(12, 14, 28, 'ink'),
        { kind: 'text', x: 50, y: 34, text: name, size: 17, fill: 'ink', font: 'sans' },
      ],
      'pop',
    ),
  ]),
  group(210, 40, [
    rect(0, 0, 330, 290, 'white', [WINDOW_RADIUS, WINDOW_RADIUS, 0, 0]),
    rect(20, 22, 96, 12, 'ink', 6),
    ...ROLES.map(({ fill }, i) => circle(242 + i * 24, 17, 22, fill)),
    ...PIPELINE.flatMap(({ cards, fill }, column) => [
      rect(20 + column * 99, 60, 50, 7, 'muted', 3.5),
      ...Array.from({ length: cards }, (_, row) =>
        group(
          20 + column * 99,
          80 + row * 66,
          [
            rect(0, 0, 91, 58, fill, leafRadius(16)),
            rect(14, 18, 48, 8, 'ink', 4),
            rect(14, 34, 34, 6, 'muted', 3),
          ],
          'rise',
        ),
      ),
    ]),
  ]),
];

const websites: Shape[] = [
  group(56, 44, [
    rect(0, 0, 460, 290, 'ink', [WINDOW_RADIUS, WINDOW_RADIUS, 0, 0]),
    { kind: 'text', x: 28, y: 118, text: 'Move', size: 52, fill: 'white' },
    { kind: 'text', x: 28, y: 176, text: 'with it', size: 52, fill: 'yellow' },
    rect(28, 214, 96, 30, 'white', leafRadius(10)),
    rect(222, 38, 108, 108, 'yellow', leafRadius(54), 'turn'),
    rect(330, 38, 108, 108, 'cream', leafRadius(54, true), 'turn'),
    rect(222, 146, 108, 108, 'yellow300', leafRadius(54, true), 'turn'),
    rect(330, 146, 108, 108, 'yellow', leafRadius(54), 'turn'),
  ]),
  group(
    376,
    226,
    [
      {
        kind: 'path',
        d: 'M3 2 L31 23 L18 25 L12 37 Z',
        fill: 'white',
        stroke: 'ink',
        strokeWidth: 3,
      },
    ],
    'nudge',
  ),
];

const ARTICLE_COLORS: ColorToken[] = ['yellow', 'yellow200', 'yellow100'];

const platforms: Shape[] = [
  group(56, 44, [
    rect(0, 0, 460, 290, 'white', [WINDOW_RADIUS, WINDOW_RADIUS, 0, 0]),
    rect(24, 22, 20, 20, 'yellow', leafRadius(8)),
    rect(54, 28, 80, 8, 'ink', 4),
    rect(280, 20, 156, 24, 'cream', 12),
    rect(24, 62, 196, 126, 'ink', leafRadius(36)),
    rect(24, 202, 170, 12, 'ink', 6),
    rect(24, 222, 130, 8, 'muted', 4),
    ...ARTICLE_COLORS.map((color, i) =>
      group(
        240,
        62 + i * 74,
        [
          rect(0, 0, 72, 60, color, leafRadius(18)),
          rect(86, 8, 106, 10, 'ink', 5),
          rect(86, 26, 84, 7, 'muted', 3.5),
          rect(86, 40, 60, 7, 'muted', 3.5),
        ],
        'rise',
      ),
    ),
  ]),
];

const SWATCHES: ColorToken[] = ['ink', 'yellow', 'yellow300', 'yellow200'];

const chip = (x: number, w: number, text: string, fill: ColorToken, color: ColorToken): Shape =>
  group(x, 218, [
    rect(0, 0, w, 40, fill, 20),
    { kind: 'text', x: w / 2, y: 26, text, size: 16, fill: color, font: 'sans', center: true },
  ]);

const button = (x: number, fill: ColorToken, color: ColorToken): Shape =>
  group(
    x,
    128,
    [
      rect(0, 0, 108, 58, fill, leafRadius(20)),
      {
        kind: 'text',
        x: 54,
        y: 35,
        text: 'Button',
        size: 16,
        fill: color,
        font: 'sans',
        center: true,
      },
    ],
    'pop',
  );

const designSystems: Shape[] = [
  rect(48, 40, 150, 150, 'white', leafRadius(40)),
  { kind: 'text', x: 123, y: 138, text: 'Aa', size: 68, fill: 'ink', center: true },
  ...SWATCHES.map((color, i) => rect(218 + i * 78, 40, 66, 66, color, leafRadius(24), 'turn')),
  button(218, 'ink', 'white'),
  button(338, 'yellow', 'ink'),
  chip(48, 92, 'Default', 'white', 'ink'),
  chip(148, 102, 'Selected', 'yellow', 'ink'),
  chip(258, 86, 'Active', 'ink', 'white'),
  rect(370, 222, 64, 32, 'ink', 16),
  circle(406, 226, 24, 'yellow'),
  rect(450, 222, 64, 32, 'yellow200', 16),
  circle(454, 226, 24, 'white'),
  rect(48, 274, 466, 10, 'yellow200', 5),
  rect(48, 274, 280, 10, 'yellow', 5),
  group(316, 266, [circle(0, 0, 26, 'ink')], 'nudge'),
];

const phone = (fill: ColorToken): Shape => ({
  ...(rect(3, 3, 158, 324, fill, 26) as Extract<Shape, { kind: 'path' }>),
  stroke: 'ink',
  strokeWidth: 6,
});

const mobile: Shape[] = [
  group(
    110,
    56,
    [
      phone('white'),
      rect(20, 34, 70, 12, 'ink', 6),
      rect(20, 62, 124, 96, 'yellow', leafRadius(32)),
      ...[0, 1, 2].flatMap((i) => [
        rect(20, 174 + i * 42, 30, 30, 'yellow100', leafRadius(10)),
        rect(60, 180 + i * 42, 78, 7, 'ink', 3.5),
        rect(60, 193 + i * 42, 50, 6, 'muted', 3),
      ]),
    ],
    'rise',
  ),
  group(
    298,
    28,
    [
      phone('ink'),
      rect(20, 34, 54, 12, 'white', 6),
      circle(32, 72, 100, 'yellow'),
      circle(54, 94, 56, 'ink'),
      rect(20, 194, 58, 58, 'yellow300', leafRadius(20)),
      rect(86, 194, 58, 58, 'cream', leafRadius(20, true)),
      rect(20, 266, 124, 34, 'white', leafRadius(12)),
    ],
    'rise',
  ),
];

export const ILLUSTRATIONS: Record<ProjectTypeKey, Illustration> = {
  'web-apps': { background: 'yellow', shapes: webApps },
  enterprise: { background: 'ink', shapes: enterprise },
  websites: { background: 'yellow100', shapes: websites },
  platforms: { background: 'yellow300', shapes: platforms },
  'design-systems': { background: 'cream', shapes: designSystems },
  mobile: { background: 'yellow200', shapes: mobile },
};
