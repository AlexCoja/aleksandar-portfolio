import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import { Chip } from './Chip';

test('is white by default', () => {
  renderWithTheme(<Chip>Redux</Chip>);
  expect(screen.getByText('Redux')).toHaveStyle({ background: theme.colors.white });
});

test('is yellow for a core technology', () => {
  renderWithTheme(<Chip core>React</Chip>);
  expect(screen.getByText('React')).toHaveStyle({ background: theme.colors.yellow });
});
