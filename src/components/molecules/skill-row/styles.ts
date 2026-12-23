import styled from 'styled-components';
import { typography } from '@/styles/mixins';

export const Row = styled.div`
  display: flex;
  flex-direction: column;
  gap: 0.75rem;

  ${({ theme }) => theme.media.lg} {
    display: grid;
    grid-template-columns: 15rem 1fr;
    gap: 2rem;
  }
`;

export const Label = styled.h3`
  ${typography('headingS')}

  ${({ theme }) => theme.media.lg} {
    padding-top: 0.3125rem;
  }
`;

export const Skills = styled.ul`
  display: flex;
  flex-wrap: wrap;
  gap: 0.375rem;

  ${({ theme }) => theme.media.md} {
    gap: 0.5rem;
  }
`;
