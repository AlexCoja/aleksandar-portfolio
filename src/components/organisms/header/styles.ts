import styled from 'styled-components';
import { Container } from '@/components/atoms';
import { typography } from '@/styles/mixins';
import type { StyledMenuProps } from './types';

/* Sits on top of the hero's yellow. */
export const Header = styled(Container)`
  position: absolute;
  inset: 0 0 auto;
  z-index: 20;
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-block: 1.25rem;

  ${({ theme }) => theme.media.lg} {
    display: grid;
    grid-template-columns: 1fr auto 1fr;
    padding-block: 1.5rem;
  }
`;

export const Logo = styled.a`
  ${typography('headingS')}
  position: relative;
  z-index: 2;
  justify-self: start;
`;

export const Nav = styled.nav`
  display: none;

  ${({ theme }) => theme.media.lg} {
    display: block;
  }
`;

export const NavList = styled.ul`
  display: flex;
  align-items: center;
  gap: 2.25rem;
`;

export const ProfileLinks = styled.div`
  display: none;

  ${({ theme }) => theme.media.lg} {
    display: flex;
    align-items: center;
    justify-content: flex-end;
    gap: 1.75rem;
  }
`;

export const MenuButton = styled.button`
  ${typography('label')}
  position: relative;
  z-index: 2;
  /* Larger touch target without moving the label. */
  padding: 0.75rem;
  margin: -0.75rem;

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

export const Menu = styled.div<StyledMenuProps>`
  position: fixed;
  inset: 0;
  z-index: 1;
  display: flex;
  flex-direction: column;
  justify-content: flex-end;
  gap: 2.5rem;
  padding: 6rem ${({ theme }) => theme.space.gutter.mobile} 1.75rem;
  background: ${({ theme }) => theme.colors.yellow};
  clip-path: ${({ $open }) => ($open ? 'inset(0 0 0 0)' : 'inset(0 0 100% 0)')};
  visibility: ${({ $open }) => ($open ? 'visible' : 'hidden')};
  transition:
    clip-path 0.7s ${({ theme }) => theme.motion.ease.css},
    visibility 0s linear ${({ $open }) => ($open ? '0s' : '0.7s')};

  ${({ theme }) => theme.media.md} {
    padding-inline: ${({ theme }) => theme.space.gutter.desktop};
  }

  ${({ theme }) => theme.media.lg} {
    display: none;
  }
`;

export const MenuList = styled.ul`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

export const MenuLink = styled.a`
  ${typography('displayL')}
  display: inline-block;
  /* "Technologies" is the longest word that has to fit. */
  font-size: min(calc((100vw - 2.5rem) / 6), 5rem);
`;

export const MenuProfile = styled.div`
  ${typography('label')}
  display: flex;
  gap: 1.75rem;
  padding-top: 1.5rem;
  border-top: 2px solid ${({ theme }) => theme.colors.ink};
`;
