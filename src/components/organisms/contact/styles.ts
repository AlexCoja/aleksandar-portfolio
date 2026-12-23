import styled from 'styled-components';
import { Container } from '@/components/atoms';
import { typography } from '@/styles/mixins';

export const Contact = styled(Container)`
  display: flex;
  flex-direction: column;
  padding-top: 4.5rem;
  padding-bottom: 1.75rem;
  overflow: hidden;
  background: ${({ theme }) => theme.colors.yellow};

  ${({ theme }) => theme.media.md} {
    padding-top: 7rem;
    padding-bottom: 4rem;
  }
`;

export const Prompt = styled.p`
  ${typography('bodyXl')}

  ${({ theme }) => theme.media.md} {
    max-width: 15.5em;
  }
`;

export const Cta = styled.a`
  display: flex;
  align-items: center;
  justify-content: space-between;
  margin-block: 3.5rem 2.75rem;

  ${({ theme }) => theme.media.md} {
    margin-block: 5.5rem 6rem;
  }
`;

export const CtaText = styled.span`
  ${typography('displayXl')}
  margin-left: -0.03em;
  white-space: nowrap;
`;

export const Arrow = styled.span`
  display: block;
  flex-shrink: 0;
  width: 3.5rem;
  height: 3.5rem;

  ${({ theme }) => theme.media.md} {
    width: 11.67vw;
    max-width: 12rem;
    height: auto;
    aspect-ratio: 1;
  }
`;

export const Bottom = styled.div`
  ${typography('label')}
  position: relative;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;
  padding-top: calc(1.5rem + 2px);

  /* The line above the links. Scroll draws it by changing --line from 0 to 1. */
  &::before {
    content: '';
    position: absolute;
    inset: 0 0 auto;
    height: 2px;
    background: ${({ theme }) => theme.colors.ink};
    transform: scaleX(var(--line, 1));
    transform-origin: left;
  }

  ${({ theme }) => theme.media.md} {
    flex-direction: row;
    justify-content: space-between;
    padding-top: calc(2.25rem + 2px);
  }
`;

export const Links = styled.ul`
  display: flex;
  gap: 1.5rem;

  ${({ theme }) => theme.media.md} {
    gap: 2.25rem;
  }
`;
