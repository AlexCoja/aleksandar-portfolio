import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import { ExperienceBar } from './ExperienceBar';

test('a long bar holds the years and is as wide as its share', () => {
  renderWithTheme(<ExperienceBar name="React" label="6+ years" share={0.75} color="yellow" />);
  const bar = screen.getByText('React').parentElement;
  expect(bar).toHaveStyle({ width: '75%', background: theme.colors.yellow });
  expect(bar).toHaveStyle({ color: theme.colors.ink });
  expect(bar).toContainElement(screen.getByText('6+ years'));
});

test('a short bar has the years next to it', () => {
  renderWithTheme(
    <ExperienceBar name="Architecture" label="2+ years" share={0.4} color="ink" inverted />,
  );
  const bar = screen.getByText('Architecture').parentElement;
  expect(bar).toHaveStyle({ color: theme.colors.white });
  expect(bar).not.toContainElement(screen.getByText('2+ years'));
  expect(bar?.parentElement).toContainElement(screen.getByText('2+ years'));
});

test('the years stay inside at exactly half the length', () => {
  renderWithTheme(<ExperienceBar name="Figma" label="3+ years" share={0.5} color="cream" />);
  expect(screen.getByText('Figma').parentElement).toContainElement(screen.getByText('3+ years'));
});
