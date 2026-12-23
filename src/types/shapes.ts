import type { ColorToken } from '@/styles/theme';

/** One radius, or top left, top right, bottom right, bottom left. */
export type ShapeRadius = number | [number, number, number, number];

/** `motion` ends up as `data-motion`, so GSAP can find the shapes it should move. */
export type Shape =
  | {
      kind: 'path';
      d: string;
      fill: ColorToken;
      stroke?: ColorToken;
      strokeWidth?: number;
      motion?: string;
    }
  | {
      kind: 'text';
      x: number;
      y: number;
      text: string;
      size: number;
      fill: ColorToken;
      font?: 'display' | 'sans';
      center?: boolean;
      motion?: string;
    }
  | { kind: 'group'; x: number; y: number; shapes: Shape[]; motion?: string };
