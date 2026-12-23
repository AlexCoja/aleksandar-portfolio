import type { Shape, ShapeRadius } from '@/types/shapes';
import type { ColorToken } from '@/styles/theme';

/** SVG path for a rectangle with separate corner radii: top left, top right, bottom right, bottom left. */
export const rectPath = (x: number, y: number, w: number, h: number, radius: ShapeRadius = 0) => {
  const [tl, tr, br, bl] = typeof radius === 'number' ? [radius, radius, radius, radius] : radius;
  return [
    `M${x + tl} ${y}`,
    `H${x + w - tr}`,
    `A${tr} ${tr} 0 0 1 ${x + w} ${y + tr}`,
    `V${y + h - br}`,
    `A${br} ${br} 0 0 1 ${x + w - br} ${y + h}`,
    `H${x + bl}`,
    `A${bl} ${bl} 0 0 1 ${x} ${y + h - bl}`,
    `V${y + tl}`,
    `A${tl} ${tl} 0 0 1 ${x + tl} ${y}`,
    'Z',
  ].join(' ');
};

/** Rounded so server and client render the same string. */
const round = (value: number) => Math.round(value * 1000) / 1000;

export const pointOnCircle = (center: number, radius: number, degrees: number) => {
  const angle = (degrees * Math.PI) / 180;
  return {
    x: round(center + radius * Math.cos(angle)),
    y: round(center + radius * Math.sin(angle)),
  };
};

/** Open clockwise arc; 0° points right. */
export const arcPath = (center: number, radius: number, from: number, to: number) => {
  const start = pointOnCircle(center, radius, from);
  const end = pointOnCircle(center, radius, to);
  const large = to - from > 180 ? 1 : 0;
  return `M${start.x} ${start.y} A${radius} ${radius} 0 ${large} 1 ${end.x} ${end.y}`;
};

/** Corner radii of the CV's leaf, or its mirrored version. */
export const leafRadius = (r: number, flipped = false): ShapeRadius =>
  flipped ? [0, r, 0, r] : [r, 0, r, 0];

export const rect = (
  x: number,
  y: number,
  w: number,
  h: number,
  fill: ColorToken,
  radius: ShapeRadius = 0,
  motion?: string,
): Shape => ({ kind: 'path', d: rectPath(x, y, w, h, radius), fill, motion });

export const circle = (x: number, y: number, size: number, fill: ColorToken): Shape => ({
  kind: 'path',
  d: rectPath(x, y, size, size, size / 2),
  fill,
});

export const group = (x: number, y: number, shapes: Shape[], motion?: string): Shape => ({
  kind: 'group',
  x,
  y,
  shapes,
  motion,
});
