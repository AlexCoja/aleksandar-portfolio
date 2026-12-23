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

  /* The text in the middle scales with the ring. While it turns, its corners stay inside. */
  ${({ theme }) => theme.media.belowMd} {
    container-type: inline-size;
    overflow: clip;
  }
`;

/* Phones: the empty circle that scrolling fills in. */
export const Track = styled.g`
  fill: none;
  stroke: ${({ theme }) => theme.colors.cream};

  ${({ theme }) => theme.media.md} {
    display: none;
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

  ${({ theme }) => theme.media.belowMd} {
    font-size: 19cqi;
  }
`;

export const Label = styled.span`
  ${typography('label')}
  color: ${({ theme }) => theme.colors.muted};

  ${({ theme }) => theme.media.belowMd} {
    max-width: 37cqi;
    font-size: clamp(0.875rem, 4.5cqi, 1rem);
    line-height: 1.2;
    text-align: center;
  }
`;
