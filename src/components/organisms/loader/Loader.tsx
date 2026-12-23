'use client';

import { useRef } from 'react';
import { TILE_COLORS, TILE_COUNT } from './constants';
import { useLoader } from './hooks/useLoader';
import * as S from './styles';

export const Loader = () => {
  const root = useRef<HTMLDivElement>(null);
  useLoader(root);

  return (
    <S.Loader ref={root} data-loader aria-hidden="true">
      {Array.from({ length: TILE_COUNT }, (_, i) => (
        <S.Tile
          key={i}
          data-loader-tile
          $color={TILE_COLORS[i % TILE_COLORS.length]!}
          $flipped={i % 2 === 1}
        />
      ))}
      {/* Without JavaScript there is nothing to wait for. */}
      <noscript>
        <style>{'[data-loader]{display:none!important}'}</style>
      </noscript>
    </S.Loader>
  );
};
