import styled from 'styled-components';
import { typography } from '@/styles/mixins';
import type { StyledArcProps } from './types';

export const Ring = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 1;

  svg {
    width: 100%;
    height: 100%;
  }
`;

export const Arc = styled.path<StyledArcProps>`
  fill: none;
  stroke: ${({ theme, $color }) => theme.colors[$color]};
  stroke-dasharray: 1;
`;

/* Too small to read on a phone, where the colored keys in the list do the job. */
export const Labels = styled.g`
  font-family: ${({ theme }) => theme.fonts.sans};
  font-size: 16px;
  font-weight: 500;
  text-anchor: middle;

  ${({ theme }) => theme.media.belowMd} {
    display: none;
  }
`;

export const OuterLabel = styled.text`
  fill: ${({ theme }) => theme.colors.ink};
`;

export const InnerLabel = styled.g`
  fill: ${({ theme }) => theme.colors.white};
`;

export const Center = styled.p`
  position: absolute;
  inset: 0;
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
`;

export const Value = styled.span`
  ${typography('displayL')}
`;

export const Label = styled.span`
  ${typography('label')}
  color: ${({ theme }) => theme.colors.muted};
`;
