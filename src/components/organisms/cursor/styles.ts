import { createGlobalStyle, styled } from 'styled-components';
import { CURSOR_CLASS } from './constants';

export const Dot = styled.div`
  position: fixed;
  top: 0;
  left: 0;
  z-index: 90;
  width: 0.5rem;
  height: 0.5rem;
  margin: -0.25rem 0 0 -0.25rem;
  border-radius: 50%;
  background: ${({ theme }) => theme.colors.ink};
  /* A light rim, so the dot also shows on the ink sections. */
  box-shadow: 0 0 0 1px ${({ theme }) => theme.colors.cream};
  pointer-events: none;
  opacity: 0;
`;

/** Hide the system cursor only while the custom one is running. */
export const HideSystemCursor = createGlobalStyle`
  html.${CURSOR_CLASS},
  html.${CURSOR_CLASS} * {
    cursor: none !important;
  }
`;
