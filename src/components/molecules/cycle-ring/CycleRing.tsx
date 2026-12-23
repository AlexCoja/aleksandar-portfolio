'use client';

import { useId } from 'react';
import { arcPath, pointOnCircle } from '@/utils/shapes';
import { CENTER, INNER, INNER_ARCS, OUTER, OUTER_ARCS, SIZE } from './constants';
import * as S from './styles';
import type { CycleRingProps } from './types';

export const CycleRing = ({ value, label }: CycleRingProps) => {
  const id = useId();

  return (
    <S.Ring>
      <svg viewBox={`0 0 ${SIZE} ${SIZE}`} aria-hidden="true">
        <S.Track>
          {OUTER_ARCS.map((arc) => (
            <path
              key={arc.stage}
              d={arcPath(CENTER, OUTER.radius, arc.from + 1, arc.to - 1)}
              strokeWidth={OUTER.width}
            />
          ))}
          {INNER_ARCS.map((arc) => (
            <path
              key={arc.stage}
              d={arcPath(CENTER, INNER.radius, arc.from + 1.5, arc.to - 1.5)}
              strokeWidth={INNER.width}
            />
          ))}
        </S.Track>

        {OUTER_ARCS.map((arc) => (
          <S.Arc
            key={arc.stage}
            data-arc={arc.stage}
            d={arcPath(CENTER, OUTER.radius, arc.from + 1, arc.to - 1)}
            pathLength={1}
            strokeWidth={OUTER.width}
            $color={arc.color}
          />
        ))}
        {INNER_ARCS.map((arc) => (
          <S.Arc
            key={arc.stage}
            data-arc={arc.stage}
            d={arcPath(CENTER, INNER.radius, arc.from + 1.5, arc.to - 1.5)}
            pathLength={1}
            strokeWidth={INNER.width}
            $color={arc.color}
          />
        ))}

        <S.Labels>
          {OUTER_ARCS.map((arc) => {
            const point = pointOnCircle(CENTER, OUTER.radius, (arc.from + arc.to) / 2);
            return (
              <S.OuterLabel
                key={arc.stage}
                x={point.x}
                y={point.y}
                dy="0.35em"
                data-arc-label={arc.stage}
              >
                {arc.label}
              </S.OuterLabel>
            );
          })}
          {INNER_ARCS.map((arc) => (
            <S.InnerLabel key={arc.stage} data-arc-label={arc.stage}>
              <path
                id={`${id}${arc.stage}`}
                d={arcPath(CENTER, INNER.textRadius, arc.textFrom, arc.textFrom + 90)}
                fill="none"
              />
              <text>
                <textPath href={`#${id}${arc.stage}`} startOffset="50%">
                  {arc.label}
                </textPath>
              </text>
            </S.InnerLabel>
          ))}
        </S.Labels>
      </svg>

      <S.Center>
        <S.Value>{value}</S.Value>
        <S.Label>{label}</S.Label>
      </S.Center>
    </S.Ring>
  );
};
