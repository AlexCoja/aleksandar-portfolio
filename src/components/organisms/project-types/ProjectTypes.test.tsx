import { fireEvent, screen } from '@testing-library/react';
import { beforeEach, expect, test, vi } from 'vitest';
import { site } from '@/data/site';
import { setDevice } from '@/test/device';
import { renderWithTheme } from '@/test/render';
import { ProjectTypes } from './ProjectTypes';

const { title, items } = site.projectTypes;

// The version without pinning, because jsdom has no layout to pin.
beforeEach(() => setDevice({ reducedMotion: true }));

test('is a labelled section with a card per project type', () => {
  const { container } = renderWithTheme(<ProjectTypes title={title} items={items} />);
  expect(screen.getByRole('region', { name: title })).toHaveAttribute('id', 'projects');
  expect(container.querySelectorAll('[data-slide]')).toHaveLength(items.length);
});

test('starts at the first card, with nothing before it', () => {
  renderWithTheme(<ProjectTypes title={title} items={items} />);
  expect(screen.getByText(`1 / ${items.length}`)).toHaveAttribute('aria-live', 'polite');
  expect(screen.getByRole('button', { name: '← Previous' })).toBeDisabled();
  expect(screen.getByRole('button', { name: 'Next →' })).toBeEnabled();
});

test('a single card has nowhere to go', () => {
  renderWithTheme(<ProjectTypes title={title} items={items.slice(0, 1)} />);
  expect(screen.getByRole('button', { name: 'Next →' })).toBeDisabled();
});

test('the buttons move to the next and previous card, and the counter follows', () => {
  // Three cards in a track of 3000px, seen through a window of 1000px.
  vi.spyOn(Element.prototype, 'scrollWidth', 'get').mockReturnValue(3000);
  vi.spyOn(Element.prototype, 'clientWidth', 'get').mockReturnValue(1000);
  const { container } = renderWithTheme(<ProjectTypes title={title} items={items.slice(0, 3)} />);
  const viewport = container.querySelector('[data-cursor]')!;

  fireEvent.click(screen.getByRole('button', { name: 'Next →' }));
  expect(viewport.scrollTo).toHaveBeenLastCalledWith({ left: 1000 });

  viewport.scrollLeft = 2000;
  fireEvent.scroll(viewport);
  expect(screen.getByText('3 / 3')).toBeInTheDocument();
  expect(screen.getByRole('button', { name: 'Next →' })).toBeDisabled();

  fireEvent.click(screen.getByRole('button', { name: '← Previous' }));
  expect(viewport.scrollTo).toHaveBeenLastCalledWith({ left: 1000 });
});
