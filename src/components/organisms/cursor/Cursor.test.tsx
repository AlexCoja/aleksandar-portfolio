import { expect, test } from 'vitest';
import { renderWithTheme } from '@/test/render';
import { Cursor } from './Cursor';

test('is a hidden, decorative dot until the mouse moves', () => {
  const { container } = renderWithTheme(<Cursor />);
  expect(container.firstElementChild).toHaveAttribute('aria-hidden', 'true');
  expect(container.firstElementChild).toHaveStyle({ opacity: '0', pointerEvents: 'none' });
});
