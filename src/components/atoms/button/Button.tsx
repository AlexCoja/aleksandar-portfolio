'use client';

import * as S from './styles';
import type { ButtonProps } from './types';

/** A link that looks like a button, with the CV's leaf corners. */
export const Button = ({
  children,
  variant = 'primary',
  external = false,
  ...rest
}: ButtonProps) => {
  return (
    <S.Button
      $variant={variant}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
      {...rest}
    >
      {children}
    </S.Button>
  );
};
