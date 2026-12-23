import styled from 'styled-components';
import { typography } from '@/styles/mixins';
import type { StyledBarProps } from './types';

export const Bar = styled.div<StyledBarProps>`
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 1rem;
  width: ${({ $share }) => $share * 100}%;
  height: 4rem;
  padding-inline: 1.125rem 1.25rem;
  border-bottom-right-radius: 2rem;
  background: ${({ theme, $color }) => theme.colors[$color]};
  color: ${({ theme, $inverted }) => ($inverted ? theme.colors.white : theme.colors.ink)};

  ${({ theme }) => theme.media.md} {
    height: 6rem;
    padding-inline: 2rem 2.25rem;
    border-bottom-right-radius: 3rem;
  }
`;

export const Row = styled.li`
  display: flex;
  align-items: center;
  gap: 0.75rem;
  white-space: nowrap;

  &:first-child ${Bar} {
    border-top-left-radius: 2rem;
  }

  ${({ theme }) => theme.media.md} {
    gap: 1.5rem;

    &:first-child ${Bar} {
      border-top-left-radius: 3rem;
    }
  }
`;

export const Name = styled.span`
  ${typography('headingL')}

  ${({ theme }) => theme.media.belowMd} {
    font-size: min(1.125rem, 4.6vw);
  }
`;

export const Years = styled.span`
  ${typography('label')}

  ${({ theme }) => theme.media.md} {
    ${typography('headingS')}
  }
`;
