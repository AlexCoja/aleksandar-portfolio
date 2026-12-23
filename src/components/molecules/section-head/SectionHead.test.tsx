import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { renderWithTheme } from '@/test/render';
import { SectionHead } from './SectionHead';

test('renders the heading with its id, and the intro', () => {
  renderWithTheme(<SectionHead id="services-title" title="Services" intro="What I do." />);
  expect(screen.getByRole('heading', { level: 2, name: 'Services' })).toHaveAttribute(
    'id',
    'services-title',
  );
  expect(screen.getByText('What I do.')).toBeInTheDocument();
});
