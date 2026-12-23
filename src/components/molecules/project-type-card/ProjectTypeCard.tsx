'use client';

import { useRef } from 'react';
import { Chip, ShapeArt } from '@/components/atoms';
import { ART_HEIGHT, ART_WIDTH, ILLUSTRATIONS } from './constants';
import { useIllustrationMotion } from './hooks/useIllustrationMotion';
import * as S from './styles';
import type { ProjectTypeCardProps } from './types';

export const ProjectTypeCard = ({ project, active }: ProjectTypeCardProps) => {
  const root = useRef<HTMLElement>(null);
  useIllustrationMotion(root, active);

  const { background, shapes } = ILLUSTRATIONS[project.key];

  return (
    <S.Card ref={root} data-slide>
      <S.Illustration $background={background}>
        <ShapeArt width={ART_WIDTH} height={ART_HEIGHT} shapes={shapes} />
      </S.Illustration>
      <S.Title>{project.title}</S.Title>
      <S.Description>{project.description}</S.Description>
      <S.Stack aria-label="Main tools">
        {project.stack.map((tool) => (
          <li key={tool}>
            <Chip core>{tool}</Chip>
          </li>
        ))}
      </S.Stack>
    </S.Card>
  );
};
