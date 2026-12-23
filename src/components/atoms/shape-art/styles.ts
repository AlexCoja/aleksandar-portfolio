import styled from 'styled-components';
import type { StyledPathProps, StyledShapeTextProps } from './types';

export const Art = styled.svg`
  width: 100%;
  height: 100%;
`;

export const ShapePath = styled.path<StyledPathProps>`
  fill: ${({ theme, $fill }) => theme.colors[$fill]};
  stroke: ${({ theme, $stroke }) => ($stroke ? theme.colors[$stroke] : 'none')};
  stroke-linejoin: round;
`;

export const ShapeText = styled.text<StyledShapeTextProps>`
  fill: ${({ theme, $fill }) => theme.colors[$fill]};
  font-family: ${({ theme, $font }) => theme.fonts[$font]};
  font-size: ${({ $size }) => $size}px;
  font-weight: ${({ $font }) => ($font === 'display' ? 700 : 500)};
  letter-spacing: ${({ $font }) => ($font === 'display' ? '-0.02em' : '0')};
`;
