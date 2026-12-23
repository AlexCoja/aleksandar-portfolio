'use client';

import { SHORT_BAR } from './constants';
import * as S from './styles';
import type { ExperienceBarProps } from './types';

export const ExperienceBar = ({
  name,
  label,
  share,
  color,
  inverted = false,
}: ExperienceBarProps) => {
  const years = <S.Years>{label}</S.Years>;
  const short = share < SHORT_BAR;

  return (
    <S.Row data-bar>
      <S.Bar $share={share} $color={color} $inverted={inverted}>
        <S.Name>{name}</S.Name>
        {!short && years}
      </S.Bar>
      {short && years}
    </S.Row>
  );
};
