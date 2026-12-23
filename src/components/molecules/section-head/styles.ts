import styled from 'styled-components';
import { typography } from '@/styles/mixins';

export const Head = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1.25rem;

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    justify-content: space-between;
    gap: 2rem;
  }
`;

export const Title = styled.h2`
  ${typography('displayL')}
  margin-left: -0.03em;

  /* "Technologies" has to fit on one line. */
  ${({ theme }) => theme.media.belowMd} {
    font-size: calc((100vw - 2.5rem) / 6);
  }
`;

export const Intro = styled.p`
  ${typography('bodyL')}
  color: ${({ theme }) => theme.colors.muted};

  ${({ theme }) => theme.media.md} {
    width: min(29.25rem, 34vw);
    padding-top: 0.75rem;
  }
`;
