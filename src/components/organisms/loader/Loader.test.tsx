import { expect, test } from 'vitest';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import { TILE_COLORS, TILE_COUNT } from './constants';
import { Loader } from './Loader';

test('covers the page with colored tiles, hidden from screen readers', () => {
  const { container } = renderWithTheme(<Loader />);
  expect(container.querySelector('[data-loader]')).toHaveAttribute('aria-hidden', 'true');
  const tiles = container.querySelectorAll('[data-loader-tile]');
  expect(tiles).toHaveLength(TILE_COUNT);
  expect(tiles[0]).toHaveStyle({ background: theme.colors[TILE_COLORS[0]!] });
  expect(tiles[TILE_COLORS.length]).toHaveStyle({ background: theme.colors[TILE_COLORS[0]!] });
});
