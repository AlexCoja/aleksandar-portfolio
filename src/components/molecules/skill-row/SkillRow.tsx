'use client';

import { Chip } from '@/components/atoms';
import * as S from './styles';
import type { SkillRowProps } from './types';

export const SkillRow = ({ label, skills, core }: SkillRowProps) => {
  return (
    <S.Row data-skill-row>
      <S.Label>{label}</S.Label>
      <S.Skills>
        {skills.map((skill) => (
          <li key={skill} data-skill>
            <Chip core={core.includes(skill)}>{skill}</Chip>
          </li>
        ))}
      </S.Skills>
    </S.Row>
  );
};
