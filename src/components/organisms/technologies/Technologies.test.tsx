import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { site } from '@/data/site';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import { Technologies } from './Technologies';

const bar = (name: string) =>
  screen.getAllByText(name).find((element) => element.closest('[data-bar]'))!.parentElement;

test('is a labelled section with a bar per technology and a row per skill group', () => {
  const { container } = renderWithTheme(<Technologies {...site.technologies} />);
  expect(screen.getByRole('region', { name: site.technologies.title })).toHaveAttribute(
    'id',
    'technologies',
  );
  expect(container.querySelectorAll('[data-bar]')).toHaveLength(
    site.technologies.experience.length,
  );
  expect(container.querySelectorAll('[data-skill-row]')).toHaveLength(
    site.technologies.groups.length,
  );
});

test('bars are measured against the longest one', () => {
  renderWithTheme(
    <Technologies
      {...site.technologies}
      groups={[]}
      experience={[
        { name: 'React', years: 8, label: '8 years' },
        { name: 'Node.js', years: 4, label: '4 years' },
      ]}
    />,
  );
  expect(bar('React')).toHaveStyle({ width: '100%', color: theme.colors.ink });
  expect(bar('Node.js')).toHaveStyle({ width: '50%' });
});

test('text on the ink bar is white', () => {
  renderWithTheme(<Technologies {...site.technologies} />);
  expect(bar('Architecture')).toHaveStyle({
    background: theme.colors.ink,
    color: theme.colors.white,
  });
});
