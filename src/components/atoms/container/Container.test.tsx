import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { renderWithTheme } from '@/test/render';
import { Container } from './Container';

test('is a div by default', () => {
  renderWithTheme(<Container data-testid="box">Content</Container>);
  expect(screen.getByTestId('box').tagName).toBe('DIV');
  expect(screen.getByTestId('box')).toHaveTextContent('Content');
});

test('can be another element and passes attributes on', () => {
  renderWithTheme(
    <Container as="section" aria-label="Work">
      Content
    </Container>,
  );
  expect(screen.getByRole('region', { name: 'Work' }).tagName).toBe('SECTION');
});
