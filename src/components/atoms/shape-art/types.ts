import type { ColorToken } from '@/styles/theme';
import type { Shape } from '@/types/shapes';

export type ShapeArtProps = {
  width: number;
  height: number;
  shapes: Shape[];
  className?: string;
};

export type StyledPathProps = { $fill: ColorToken; $stroke?: ColorToken };

export type StyledShapeTextProps = {
  $fill: ColorToken;
  $size: number;
  $font: 'display' | 'sans';
};
