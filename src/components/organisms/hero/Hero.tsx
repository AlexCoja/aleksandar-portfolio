'use client';

import Image from 'next/image';
import { useRef } from 'react';
import { Button } from '@/components/atoms';
import { TILES } from './constants';
import { useHeroMotion } from './hooks/useHeroMotion';
import * as S from './styles';
import type { HeroProps } from './types';

export const Hero = ({ name, fullName, role, statement, facts }: HeroProps) => {
  const root = useRef<HTMLElement>(null);
  useHeroMotion(root);

  return (
    <S.Hero ref={root} aria-labelledby="hero-title">
      <S.Main forwardedAs="div">
        <S.Name id="hero-title" aria-label={fullName} data-hero-name>
          <S.NameLine aria-hidden="true" data-hero-line>
            {name.first}
          </S.NameLine>
          <S.NameLine aria-hidden="true" data-hero-line>
            {name.last}
          </S.NameLine>
        </S.Name>

        <S.Pitch>
          <S.Statement data-hero-meta>{statement}</S.Statement>
          <S.Role data-hero-meta>{role}</S.Role>
          <S.Actions data-hero-meta>
            <Button href="#contact">Start a project</Button>
            <Button href="#projects" variant="outline">
              See what I can build
            </Button>
          </S.Actions>
        </S.Pitch>

        <S.Mosaic>
          {TILES.map((tile) => (
            <S.Cell
              key={`${tile.column}-${tile.row}`}
              data-hero-tile
              $column={tile.column}
              $row={tile.row}
              $mobile={tile.mobile}
            >
              <S.Tile data-hero-leaf $color={tile.color} $flipped={tile.flipped} />
            </S.Cell>
          ))}
          <S.Photo data-hero-tile>
            <Image
              src="/images/aleksandar-licanin.jpg"
              alt={`Portrait of ${fullName}`}
              fill
              sizes="(min-width: 768px) 24vw, 60vw"
              preload
            />
          </S.Photo>
        </S.Mosaic>
      </S.Main>

      <S.Facts>
        {facts.map((fact) => (
          <S.Fact key={fact.label} $desktopOnly={!fact.mobile}>
            {fact.mobile && fact.mobile !== fact.label ? (
              <>
                <S.FactMobile>{fact.mobile}</S.FactMobile>
                <S.FactDesktop>{fact.label}</S.FactDesktop>
              </>
            ) : (
              fact.label
            )}
          </S.Fact>
        ))}
      </S.Facts>
    </S.Hero>
  );
};
