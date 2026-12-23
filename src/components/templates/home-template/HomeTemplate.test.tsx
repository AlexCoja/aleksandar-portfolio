import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { site } from '@/data/site';
import { setDevice } from '@/test/device';
import { renderWithTheme } from '@/test/render';
import { HomeTemplate } from './HomeTemplate';

test('puts every section on the page, in order', () => {
  const { container } = renderWithTheme(<HomeTemplate site={site} />);
  const sections = [...container.querySelectorAll('main > *, .pin-spacer > section, footer')];
  const ids = sections.map((section) => section.id).filter(Boolean);
  expect(ids).toEqual(['services', 'projects', 'technologies', 'profile', 'contact']);
  expect(container.querySelector('[data-loader]')).toBeInTheDocument();
});

test('every menu link leads to a section', () => {
  const { container } = renderWithTheme(<HomeTemplate site={site} />);
  ['#top', ...site.nav.map((item) => item.href)].forEach((href) =>
    expect(container.querySelector(href)).toBeInTheDocument(),
  );
});

test('passes the profile links on to the footer', () => {
  setDevice({ reducedMotion: true });
  renderWithTheme(<HomeTemplate site={site} />);
  const footer = document.querySelector('footer')!;
  [site.linkedin, site.cv, site.github!].forEach((href) =>
    expect(footer.querySelector(`a[href="${href}"]`)).toBeInTheDocument(),
  );
  expect(screen.getByText(`© 2026 ${site.fullName}`)).toBeInTheDocument();
});
