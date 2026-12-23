'use client';

import { useRef } from 'react';
import { Button, ShapeArt } from '@/components/atoms';
import { CV_ART, CV_SIZE, TILES_ART, TILES_SIZE } from './constants';
import { useProfileMotion } from './hooks/useProfileMotion';
import * as S from './styles';
import type { ProfileLinksProps } from './types';

export const ProfileLinks = ({ cvText, cvHref, linkedinText, linkedinHref }: ProfileLinksProps) => {
  const root = useRef<HTMLElement>(null);
  useProfileMotion(root);

  return (
    <S.Section forwardedAs="section" id="profile" ref={root} aria-label="CV and LinkedIn">
      <S.Card $color="yellow" data-profile-card>
        <S.Title>CV</S.Title>
        <S.Text>{cvText}</S.Text>
        <Button href={cvHref} download>
          Download CV
        </Button>
        <S.CvPage data-cv-page>
          <div data-cv-sheet>
            <ShapeArt {...CV_SIZE} shapes={CV_ART} />
          </div>
        </S.CvPage>
      </S.Card>

      <S.Card $color="yellow100" data-profile-card>
        <S.Title>LinkedIn</S.Title>
        <S.Text>{linkedinText}</S.Text>
        <Button href={linkedinHref} external>
          Open LinkedIn
        </Button>
        <S.Tiles data-tiles>
          <ShapeArt {...TILES_SIZE} shapes={TILES_ART} />
        </S.Tiles>
      </S.Card>
    </S.Section>
  );
};
