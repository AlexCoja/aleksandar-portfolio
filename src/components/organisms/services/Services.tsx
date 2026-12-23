'use client';

import { useRef } from 'react';
import { CycleRing, SectionHead } from '@/components/molecules';
import { STAGE_COLORS } from './constants';
import { useFullCircle } from './hooks/useFullCircle';
import * as S from './styles';
import type { ServicesProps } from './types';

export const Services = ({ title, intro, years, items }: ServicesProps) => {
  const root = useRef<HTMLElement>(null);
  useFullCircle(root);

  return (
    <S.Section forwardedAs="section" id="services" ref={root} aria-labelledby="services-title">
      <SectionHead id="services-title" title={title} intro={intro} />

      <S.Content>
        <S.RingColumn data-ring>
          <CycleRing value={years.value} label={years.label} />
        </S.RingColumn>

        <S.List>
          {items.map((service) => (
            <S.Item key={service.stage} data-service={service.stage}>
              <S.Key aria-hidden="true" $color={STAGE_COLORS[service.stage]} />
              <div>
                <S.Title>{service.title}</S.Title>
                <S.Description>{service.description}</S.Description>
              </div>
            </S.Item>
          ))}
        </S.List>
      </S.Content>
    </S.Section>
  );
};
