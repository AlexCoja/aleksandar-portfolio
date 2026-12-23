'use client';

import { useRef } from 'react';
import { RollLink, ShapeArt } from '@/components/atoms';
import { ARROW_ART, ARROW_SIZE } from './constants';
import { useContactMotion } from './hooks/useContactMotion';
import * as S from './styles';
import type { ContactProps } from './types';

export const Contact = ({ prompt, cta, email, linkedin, github, cv, name }: ContactProps) => {
  const root = useRef<HTMLElement>(null);
  const ctaRef = useRef<HTMLAnchorElement>(null);
  const arrow = useRef<HTMLSpanElement>(null);
  useContactMotion({ root, cta: ctaRef, arrow });

  const mailto = `mailto:${email}`;

  return (
    <S.Contact forwardedAs="footer" id="contact" ref={root}>
      <S.Prompt>{prompt}</S.Prompt>

      <S.Cta href={mailto} ref={ctaRef} aria-label={`${cta}, send an email`}>
        <S.CtaText data-cta-text>{cta}</S.CtaText>
        <S.Arrow ref={arrow}>
          <ShapeArt {...ARROW_SIZE} shapes={ARROW_ART} />
        </S.Arrow>
      </S.Cta>

      <S.Bottom data-contact-bottom>
        <S.Links>
          <li>
            <RollLink href={mailto}>Email</RollLink>
          </li>
          <li>
            <RollLink href={linkedin} external>
              LinkedIn
            </RollLink>
          </li>
          <li>
            <RollLink href={cv} download>
              CV
            </RollLink>
          </li>
          {github && (
            <li>
              <RollLink href={github} external>
                GitHub
              </RollLink>
            </li>
          )}
        </S.Links>
        <p>© 2026 {name}</p>
      </S.Bottom>
    </S.Contact>
  );
};
