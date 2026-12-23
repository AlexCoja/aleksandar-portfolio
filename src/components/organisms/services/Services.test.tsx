import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { site } from '@/data/site';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import { STAGE_COLORS } from './constants';
import { Services } from './Services';

test('is a labelled section with the ring and every service', () => {
  renderWithTheme(<Services {...site.services} />);
  expect(screen.getByRole('region', { name: site.services.title })).toHaveAttribute(
    'id',
    'services',
  );
  expect(screen.getByText(site.services.years.value)).toBeInTheDocument();
  site.services.items.forEach((service) => {
    expect(screen.getByRole('heading', { name: service.title })).toBeInTheDocument();
    expect(screen.getByText(service.description)).toBeInTheDocument();
  });
});

test('each service has the color of its arc', () => {
  const { container } = renderWithTheme(<Services {...site.services} />);
  site.services.items.forEach(({ stage }) => {
    const color = theme.colors[STAGE_COLORS[stage]];
    expect(container.querySelector(`[data-service="${stage}"] [aria-hidden]`)).toHaveStyle({
      background: color,
    });
    expect(container.querySelector(`[data-arc="${stage}"]`)).toHaveStyle({ stroke: color });
  });
});
