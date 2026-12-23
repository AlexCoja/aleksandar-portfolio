'use client';

import * as S from './styles';
import type { SectionHeadProps } from './types';

export const SectionHead = ({ id, title, intro }: SectionHeadProps) => {
  return (
    <S.Head>
      <S.Title id={id}>{title}</S.Title>
      <S.Intro>{intro}</S.Intro>
    </S.Head>
  );
};
