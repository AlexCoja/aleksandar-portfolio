'use client';

import { useRef } from 'react';
import { useCursor } from './hooks/useCursor';
import * as S from './styles';

export const Cursor = () => {
  const dot = useRef<HTMLDivElement>(null);
  useCursor(dot);

  return (
    <>
      <S.HideSystemCursor />
      <S.Dot ref={dot} aria-hidden="true" />
    </>
  );
};
