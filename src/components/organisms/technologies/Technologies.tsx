'use client';

import { useRef } from 'react';
import { ExperienceBar, SectionHead, SkillRow } from '@/components/molecules';
import { BAR_COLORS } from './constants';
import { useTechnologiesReveal } from './hooks/useTechnologiesReveal';
import * as S from './styles';
import type { TechnologiesProps } from './types';

export const Technologies = ({ title, intro, experience, core, groups }: TechnologiesProps) => {
  const root = useRef<HTMLElement>(null);
  useTechnologiesReveal(root);

  const longest = Math.max(...experience.map((item) => item.years));

  return (
    <S.Section
      forwardedAs="section"
      id="technologies"
      ref={root}
      aria-labelledby="technologies-title"
    >
      <SectionHead id="technologies-title" title={title} intro={intro} />

      <S.Bars data-bars>
        {experience.map((item, i) => {
          const color = BAR_COLORS[i % BAR_COLORS.length]!;
          return (
            <ExperienceBar
              key={item.name}
              name={item.name}
              label={item.label}
              share={item.years / longest}
              color={color}
              inverted={color === 'ink'}
            />
          );
        })}
      </S.Bars>

      <S.Panel>
        {groups.map((group) => (
          <SkillRow key={group.label} {...group} core={core} />
        ))}
      </S.Panel>
    </S.Section>
  );
};
