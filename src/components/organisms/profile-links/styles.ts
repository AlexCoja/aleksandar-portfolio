import styled from 'styled-components';
import { Container } from '@/components/atoms';
import { leaf, typography } from '@/styles/mixins';
import type { StyledCardProps } from './types';

export const Section = styled(Container)`
  display: grid;
  gap: 0.75rem;
  padding-bottom: ${({ theme }) => theme.space.section.mobile};

  ${({ theme }) => theme.media.md} {
    grid-template-columns: 1fr 1fr;
    gap: 1rem;
    padding-bottom: ${({ theme }) => theme.space.section.desktop};
  }
`;

export const Card = styled.article<StyledCardProps>`
  ${leaf('4rem')}
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  min-height: 17.5rem;
  padding: 1.875rem 1.75rem;
  overflow: hidden;
  background: ${({ theme, $color }) => theme.colors[$color]};

  > a {
    margin-top: auto;
  }

  ${({ theme }) => theme.media.md} {
    ${leaf('7rem')}
    min-height: 31.25rem;
    padding: 3.5rem;
  }
`;

export const Title = styled.h2`
  ${typography('displayL')}
  margin-left: -0.03em;

  ${({ theme }) => theme.media.md} {
    font-size: clamp(3.5rem, 7.78vw, 8rem);
  }
`;

export const Text = styled.p`
  ${typography('bodyL')}
  max-width: 17rem;
  margin-block: 0.75rem 1.5rem;

  ${({ theme }) => theme.media.md} {
    margin-top: 1.25rem;
  }
`;

/* The drawings only fit beside the text on wide screens. */
export const CvPage = styled.div`
  position: absolute;
  right: 1.5rem;
  bottom: -1.5rem;
  display: none;
  width: 16.25rem;
  transform: rotate(6deg);

  ${({ theme }) => theme.media.lg} {
    display: block;
  }
`;

export const Tiles = styled.div`
  position: absolute;
  right: 2.5rem;
  bottom: 3rem;
  display: none;
  width: 15.5rem;

  ${({ theme }) => theme.media.lg} {
    display: block;
  }
`;
