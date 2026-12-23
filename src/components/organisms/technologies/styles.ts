import styled from 'styled-components';
import { Container } from '@/components/atoms';
import { leaf, sectionSpacing } from '@/styles/mixins';

export const Section = styled(Container)`
  ${sectionSpacing}
`;

export const Bars = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.25rem;
  margin-top: 2rem;

  ${({ theme }) => theme.media.md} {
    gap: 0.375rem;
    margin-top: 5rem;
  }
`;

export const Panel = styled.div`
  ${leaf('4rem')}
  display: flex;
  flex-direction: column;
  gap: 1.75rem;
  margin-top: 2rem;
  padding: 2.75rem 1.375rem 3rem;
  background: ${({ theme }) => theme.colors.cream};

  ${({ theme }) => theme.media.md} {
    ${leaf('6rem')}
    gap: 1.5rem;
    margin-top: 4rem;
    padding: 4rem 3.5rem;
  }
`;
