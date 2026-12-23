'use client';

import * as S from './styles';
import type { RollLinkProps } from './types';

export const RollLink = ({ href, children, external = false, download }: RollLinkProps) => {
  return (
    <S.Link
      href={href}
      download={download}
      {...(external && { target: '_blank', rel: 'noopener noreferrer' })}
    >
      <S.Track>
        <S.Line>{children}</S.Line>
        <S.Line aria-hidden="true">{children}</S.Line>
      </S.Track>
    </S.Link>
  );
};
