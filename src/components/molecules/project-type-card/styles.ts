import styled from 'styled-components';
import { leaf, typography } from '@/styles/mixins';
import type { StyledIllustrationProps } from './types';

/* md+: sized from --card-height (set by the slider), so a whole card fits a short screen. */
export const Card = styled.article`
  ${leaf('4rem')}
  display: flex;
  flex-direction: column;
  flex-shrink: 0;
  width: min(calc(100vw - 4.5rem), 24rem);
  padding: 0.875rem 0.875rem 2rem;
  background: ${({ theme }) => theme.colors.white};
  scroll-snap-align: start;
  user-select: none;

  ${({ theme }) => theme.media.md} {
    ${leaf('calc(var(--card-height) * 0.187)')}
    width: calc(var(--card-height) * 1.033);
    height: var(--card-height);
    padding: calc(var(--card-height) * 0.04);
  }
`;

export const Illustration = styled.div<StyledIllustrationProps>`
  ${leaf('3rem')}
  flex-shrink: 0;
  aspect-ratio: 572 / 320;
  overflow: hidden;
  background: ${({ theme, $background }) => theme.colors[$background]};

  ${({ theme }) => theme.media.md} {
    ${leaf('calc(var(--card-height) * 0.16)')}
  }
`;

export const Title = styled.h3`
  ${typography('headingL')}
  margin-top: 1rem;

  ${({ theme }) => theme.media.md} {
    margin-top: calc(var(--card-height) * 0.033);
    font-size: calc(var(--card-height) * 0.093);
  }
`;

export const Description = styled.p`
  ${typography('bodyM')}
  max-width: 31.25rem;
  margin-top: 0.375rem;
  color: ${({ theme }) => theme.colors.muted};

  ${({ theme }) => theme.media.md} {
    font-size: clamp(1rem, calc(var(--card-height) * 0.03), 1.125rem);
  }
`;

export const Stack = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;
  margin-top: 1rem;

  ${({ theme }) => theme.media.md} {
    gap: 0.5rem;
    margin-top: calc(var(--card-height) * 0.033);
  }
`;
