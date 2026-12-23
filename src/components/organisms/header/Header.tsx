'use client';

import { useRef } from 'react';
import { Button, RollLink } from '@/components/atoms';
import { MENU_ID } from './constants';
import { useHeaderIntro } from './hooks/useHeaderIntro';
import { useMobileMenu } from './hooks/useMobileMenu';
import * as S from './styles';
import type { HeaderProps } from './types';

export const Header = ({ name, nav, linkedin, cv }: HeaderProps) => {
  const root = useRef<HTMLElement>(null);
  const { menuOpen, toggleMenu, closeMenu } = useMobileMenu();
  useHeaderIntro(root);

  const tabIndex = menuOpen ? 0 : -1;

  return (
    <S.Header forwardedAs="header" ref={root}>
      <S.Logo href="#top" aria-label={`${name}, back to top`}>
        {name}
      </S.Logo>

      <S.Nav aria-label="Main">
        <S.NavList>
          {nav.map((item) => (
            <li key={item.href}>
              <RollLink href={item.href}>{item.label}</RollLink>
            </li>
          ))}
        </S.NavList>
      </S.Nav>

      <S.ProfileLinks>
        <RollLink href={linkedin} external>
          LinkedIn ↗
        </RollLink>
        <Button href={cv} download>
          Download CV
        </Button>
      </S.ProfileLinks>

      <S.MenuButton
        type="button"
        aria-expanded={menuOpen}
        aria-controls={MENU_ID}
        onClick={toggleMenu}
      >
        {menuOpen ? 'Close' : 'Menu'}
      </S.MenuButton>

      <S.Menu id={MENU_ID} $open={menuOpen} aria-hidden={!menuOpen}>
        <nav aria-label="Mobile">
          <S.MenuList>
            {nav.map((item) => (
              <li key={item.href}>
                <S.MenuLink href={item.href} tabIndex={tabIndex} onClick={closeMenu}>
                  {item.label}
                </S.MenuLink>
              </li>
            ))}
          </S.MenuList>
        </nav>
        <S.MenuProfile>
          <a href={linkedin} target="_blank" rel="noopener noreferrer" tabIndex={tabIndex}>
            LinkedIn ↗
          </a>
          <a href={cv} download tabIndex={tabIndex}>
            Download CV
          </a>
        </S.MenuProfile>
      </S.Menu>
    </S.Header>
  );
};
