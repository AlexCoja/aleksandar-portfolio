import styled, { css } from 'styled-components';
import { leaf, typography } from '@/styles/mixins';
import type { StyledButtonProps } from './types';

export const Button = styled.a<StyledButtonProps>`
  ${typography('label')}
  ${leaf('1.25rem')}
  display: inline-block;
  padding: 1rem 1.625rem;
  border: 2px solid ${({ theme }) => theme.colors.ink};
  white-space: nowrap;
  transition:
    border-radius 0.5s ${({ theme }) => theme.motion.ease.css},
    background-color 0.3s ease,
    color 0.3s ease;

  ${({ theme, $variant }) =>
    $variant === 'primary'
      ? css`
          background: ${theme.colors.ink};
          color: ${theme.colors.white};
        `
      : css`
          color: ${theme.colors.ink};
        `}

  /* The leaf flips to its other two corners. */
  &:active {
    ${leaf('1.25rem', true)}
  }

  ${({ theme }) => theme.media.hover} {
    &:hover {
      ${leaf('1.25rem', true)}
      ${({ theme, $variant }) =>
        $variant === 'outline' &&
        css`
          background: ${theme.colors.ink};
          color: ${theme.colors.white};
        `}
    }
  }
`;
