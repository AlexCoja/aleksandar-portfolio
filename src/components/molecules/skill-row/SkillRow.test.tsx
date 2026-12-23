import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import { SkillRow } from './SkillRow';

test('lists the skills and highlights only the core ones', () => {
  renderWithTheme(<SkillRow label="Frontend" skills={['React', 'Redux']} core={['React']} />);
  expect(screen.getByText('Frontend')).toBeInTheDocument();
  expect(screen.getAllByRole('listitem')).toHaveLength(2);
  expect(screen.getByText('React')).toHaveStyle({ background: theme.colors.yellow });
  expect(screen.getByText('Redux')).toHaveStyle({ background: theme.colors.white });
});
