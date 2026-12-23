import styled from 'styled-components';
import { leaf } from '@/styles/mixins';
import type { StyledTileProps } from './types';

export const Loader = styled.div`
  position: fixed;
  inset: 0;
  z-index: 100;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  align-content: start;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.ink};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: repeat(4, 1fr);
  }

  ${({ theme }) => theme.media.lg} {
    grid-template-columns: repeat(6, 1fr);
  }
`;

export const Tile = styled.span<StyledTileProps>`
  ${({ $flipped }) => leaf('50%', $flipped)}
  aspect-ratio: 1;
  background: ${({ theme, $color }) => theme.colors[$color]};
`;
