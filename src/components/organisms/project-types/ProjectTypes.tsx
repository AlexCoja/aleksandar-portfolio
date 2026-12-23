'use client';

import { useRef } from 'react';
import { ProjectTypeCard } from '@/components/molecules';
import { useProjectSlider } from './hooks/useProjectSlider';
import { useSliderDrag } from './hooks/useSliderDrag';
import * as S from './styles';
import type { ProjectTypesProps } from './types';

export const ProjectTypes = ({ title, items }: ProjectTypesProps) => {
  const root = useRef<HTMLElement>(null);
  const viewport = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLUListElement>(null);
  const count = items.length;
  const { active, goTo, trigger } = useProjectSlider({ root, viewport, track, count });
  const { startDrag, moveDrag, endDrag } = useSliderDrag(trigger);

  return (
    <S.Section forwardedAs="section" id="projects" ref={root} aria-labelledby="projects-title">
      <S.Head>
        <S.Title id="projects-title">{title}</S.Title>
        <S.Counter aria-live="polite">
          {active + 1} / {count}
        </S.Counter>
      </S.Head>

      <S.Viewport
        ref={viewport}
        onPointerDown={startDrag}
        onPointerMove={moveDrag}
        onPointerUp={endDrag}
        onPointerCancel={endDrag}
        data-cursor="grow"
      >
        <S.Track ref={track}>
          {items.map((project, i) => (
            <li key={project.key}>
              <ProjectTypeCard project={project} active={i === active} />
            </li>
          ))}
        </S.Track>
      </S.Viewport>

      <S.Controls>
        <S.Buttons>
          <S.Button type="button" onClick={() => goTo(active - 1)} disabled={active === 0}>
            ← Previous
          </S.Button>
          <S.Button type="button" onClick={() => goTo(active + 1)} disabled={active === count - 1}>
            Next →
          </S.Button>
        </S.Buttons>
        <S.HintDesktop>Drag or scroll</S.HintDesktop>
        <S.HintMobile>Swipe →</S.HintMobile>
      </S.Controls>
    </S.Section>
  );
};
