import { expect, test } from 'vitest';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import type { Shape } from '@/types/shapes';
import { ShapeArt } from './ShapeArt';

const draw = (...shapes: Shape[]) => {
  const { container } = renderWithTheme(<ShapeArt width={200} height={100} shapes={shapes} />);
  return container.querySelector('svg')!;
};

test('is decorative and keeps the drawing size', () => {
  const svg = draw();
  expect(svg).toHaveAttribute('aria-hidden', 'true');
  expect(svg).toHaveAttribute('viewBox', '0 0 200 100');
});

test('draws a path with theme colors', () => {
  const path = draw({
    kind: 'path',
    d: 'M0 0H10',
    fill: 'yellow',
    stroke: 'ink',
    strokeWidth: 3,
    motion: 'turn',
  }).querySelector('path');
  expect(path).toHaveAttribute('d', 'M0 0H10');
  expect(path).toHaveAttribute('stroke-width', '3');
  expect(path).toHaveAttribute('data-motion', 'turn');
  expect(path).toHaveStyle({ fill: theme.colors.yellow, stroke: theme.colors.ink });
});

test('draws text in the display font, or centered in the text font', () => {
  const [title, label] = draw(
    { kind: 'text', x: 1, y: 2, text: 'Move', size: 52, fill: 'white' },
    { kind: 'text', x: 3, y: 4, text: 'Button', size: 16, fill: 'ink', font: 'sans', center: true },
  ).querySelectorAll('text');
  expect(title).toHaveTextContent('Move');
  expect(title).not.toHaveAttribute('text-anchor');
  expect(title).toHaveStyle({ fontSize: '52px', fontWeight: '700' });
  expect(label).toHaveAttribute('text-anchor', 'middle');
  expect(label).toHaveStyle({ fontSize: '16px', fontWeight: '500' });
});

test('moves a group, with the animated part inside', () => {
  const group = draw({
    kind: 'group',
    x: 10,
    y: 20,
    motion: 'rise',
    shapes: [{ kind: 'path', d: 'M0 0', fill: 'ink' }],
  }).querySelector('g');
  expect(group).toHaveAttribute('transform', 'translate(10 20)');
  expect(group?.firstElementChild).toHaveAttribute('data-motion', 'rise');
  expect(group?.querySelectorAll('path')).toHaveLength(1);
});
