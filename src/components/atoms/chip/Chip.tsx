'use client';

import * as S from './styles';
import type { ChipProps } from './types';

export const Chip = ({ children, core = false }: ChipProps) => {
  return <S.Chip $core={core}>{children}</S.Chip>;
};
