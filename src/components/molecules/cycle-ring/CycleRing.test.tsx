import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { renderWithTheme } from '@/test/render';
import { CycleRing } from './CycleRing';

const STAGES = ['requirements', 'design', 'frontend', 'backend', 'management', 'leadership'];

test('shows the value and label in the middle', () => {
  renderWithTheme(<CycleRing value="8+" label="years in software" />);
  expect(screen.getByText('8+')).toBeInTheDocument();
  expect(screen.getByText('years in software')).toBeInTheDocument();
});

test('draws one arc and one label for every stage', () => {
  const { container } = renderWithTheme(<CycleRing value="8+" label="years" />);
  STAGES.forEach((stage) => {
    expect(container.querySelectorAll(`[data-arc="${stage}"]`)).toHaveLength(1);
    expect(container.querySelectorAll(`[data-arc-label="${stage}"]`)).toHaveLength(1);
  });
});

test('two rings on one page do not share the ids of their curved labels', () => {
  const { container } = renderWithTheme(
    <>
      <CycleRing value="1" label="one" />
      <CycleRing value="2" label="two" />
    </>,
  );
  const ids = [...container.querySelectorAll('path[id]')].map((path) => path.id);
  expect(new Set(ids).size).toBe(4);
  container.querySelectorAll('textPath').forEach((text) => {
    expect(ids).toContain(text.getAttribute('href')?.slice(1));
  });
});
