import styled from 'styled-components';
import { Container } from '@/components/atoms';
import { leaf, sectionSpacing, typography } from '@/styles/mixins';
import type { StyledKeyProps } from './types';

export const Section = styled(Container)`
  ${sectionSpacing}
`;

export const Content = styled.div`
  display: flex;
  flex-direction: column;
  gap: 2.25rem;
  margin-top: 2.5rem;

  ${({ theme }) => theme.media.md} {
    display: grid;
    grid-template-columns: minmax(0, 620fr) minmax(0, 620fr);
    align-items: start;
    gap: clamp(2.5rem, 7.2vw, 6.5rem);
    margin-top: 6rem;
  }
`;

/* Stays in view while the list scrolls past: beside it from md up, under it on phones. */
export const RingColumn = styled.div`
  ${({ theme }) => theme.media.belowMd} {
    --ring: min(100%, 18.75rem);

    > * {
      width: var(--ring);
      margin-inline: auto;
    }
  }

  ${({ theme }) => theme.media.pinnedRing} {
    --ring: min(100%, 40svh, 18.75rem);
    position: sticky;
    top: 0;
    z-index: 1;
    padding-block: 1.25rem 0.75rem;
    background: ${({ theme }) => theme.colors.white};

    /* The list fades out before it goes under the ring. */
    &::after {
      content: '';
      position: absolute;
      inset: 100% 0 auto;
      height: 2rem;
      background: linear-gradient(${({ theme }) => theme.colors.white}, transparent);
    }
  }

  ${({ theme }) => theme.media.md} {
    --ring: min(100%, 100svh - 6rem);
    position: sticky;
    top: max(3rem, calc(50svh - 19.375rem));
    width: var(--ring);
  }
`;

export const List = styled.ol`
  display: flex;
  flex-direction: column;
`;

export const Item = styled.li`
  display: flex;
  gap: 1.5rem;
  padding-block: 1.25rem;

  ${({ theme }) => theme.media.md} {
    padding-block: 1.75rem;
  }
`;

export const Key = styled.span<StyledKeyProps>`
  ${leaf('0.75rem')}
  flex-shrink: 0;
  width: 2rem;
  height: 2rem;
  background: ${({ theme, $color }) => theme.colors[$color]};
`;

export const Title = styled.h3`
  ${typography('headingM')}
`;

export const Description = styled.p`
  ${typography('bodyM')}
  margin-top: 0.375rem;
  color: ${({ theme }) => theme.colors.muted};
`;
