'use client';

import type { Shape } from '@/types/shapes';
import * as S from './styles';
import type { ShapeArtProps } from './types';

const renderShape = (shape: Shape, key: number) => {
  switch (shape.kind) {
    case 'group':
      return (
        <g key={key} transform={`translate(${shape.x} ${shape.y})`}>
          <g data-motion={shape.motion}>{shape.shapes.map(renderShape)}</g>
        </g>
      );
    case 'text':
      return (
        <S.ShapeText
          key={key}
          x={shape.x}
          y={shape.y}
          textAnchor={shape.center ? 'middle' : undefined}
          data-motion={shape.motion}
          $fill={shape.fill}
          $size={shape.size}
          $font={shape.font ?? 'display'}
        >
          {shape.text}
        </S.ShapeText>
      );
    case 'path':
      return (
        <S.ShapePath
          key={key}
          d={shape.d}
          strokeWidth={shape.strokeWidth}
          data-motion={shape.motion}
          $fill={shape.fill}
          $stroke={shape.stroke}
        />
      );
  }
};

/** Decorative drawing made of brand-colored shapes. Hidden from screen readers. */
export const ShapeArt = ({ width, height, shapes, className }: ShapeArtProps) => {
  return (
    <S.Art viewBox={`0 0 ${width} ${height}`} aria-hidden="true" className={className}>
      {shapes.map(renderShape)}
    </S.Art>
  );
};
