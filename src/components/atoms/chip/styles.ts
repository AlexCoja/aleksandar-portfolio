import styled from 'styled-components';
import { typography } from '@/styles/mixins';
import type { StyledChipProps } from './types';

export const Chip = styled.span<StyledChipProps>`
  ${typography('label')}
  display: inline-block;
  padding: 0.5625rem 1.125rem;
  border-radius: 999px;
  background: ${({ theme, $core }) => ($core ? theme.colors.yellow : theme.colors.white)};
  white-space: nowrap;
`;
