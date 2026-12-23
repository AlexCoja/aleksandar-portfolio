import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { site } from '@/data/site';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import { ILLUSTRATIONS } from './constants';
import { ProjectTypeCard } from './ProjectTypeCard';

test.each(site.projectTypes.items)('$title: text, tools and illustration', (project) => {
  const { container } = renderWithTheme(<ProjectTypeCard project={project} active={false} />);
  expect(screen.getByRole('heading', { name: project.title })).toBeInTheDocument();
  expect(screen.getByText(project.description)).toBeInTheDocument();
  expect(screen.getAllByRole('listitem').map((item) => item.textContent)).toEqual(project.stack);

  const art = container.querySelector('svg')!;
  expect(art.querySelectorAll('path').length).toBeGreaterThan(5);
  expect(art.parentElement).toHaveStyle({
    background: theme.colors[ILLUSTRATIONS[project.key].background],
  });
});
