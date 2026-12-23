'use client';

import * as S from './styles';
import type { ContainerProps } from './types';

/** Full-width block with the page gutters (20px mobile / 48px desktop). */
export const Container = ({ as = 'div', children, ...rest }: ContainerProps) => {
  return (
    <S.Container as={as} {...rest}>
      {children}
    </S.Container>
  );
};
