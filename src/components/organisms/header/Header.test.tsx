import { screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expect, test } from 'vitest';
import { MOBILE, setDevice } from '@/test/device';
import { renderWithTheme } from '@/test/render';
import { MENU_ID } from './constants';
import { Header } from './Header';

const props = {
  name: 'Aleksandar Ličanin',
  nav: [
    { label: 'Services', href: '#services' },
    { label: 'Contact', href: '#contact' },
  ],
  linkedin: 'https://www.linkedin.com/in/example',
  cv: '/cv.pdf',
};

test('links the name to the top of the page', () => {
  renderWithTheme(<Header {...props} />);
  expect(screen.getByRole('link', { name: /back to top/ })).toHaveAttribute('href', '#top');
});

test('has the page navigation, LinkedIn and the CV', () => {
  renderWithTheme(<Header {...props} />);
  const links = [...screen.getByLabelText('Main').querySelectorAll('a')];
  expect(links.map((link) => link.getAttribute('href'))).toEqual(['#services', '#contact']);
  const linkedin = screen.getAllByText('LinkedIn ↗')[0]!.closest('a');
  const cv = screen.getAllByText('Download CV')[0]!.closest('a');
  expect(linkedin).toHaveAttribute('target', '_blank');
  expect(cv).toHaveAttribute('href', '/cv.pdf');
  expect(cv).toHaveAttribute('download');
});

test('the mobile menu opens with its button and closes with a link', async () => {
  setDevice(MOBILE);
  renderWithTheme(<Header {...props} />);
  const menu = document.getElementById(MENU_ID)!;
  const links = [...menu.querySelectorAll('a')];
  const button = screen.getByText('Menu');

  expect(menu).toHaveAttribute('aria-hidden', 'true');
  links.forEach((link) => expect(link).toHaveAttribute('tabindex', '-1'));

  await userEvent.click(button);
  expect(button).toHaveTextContent('Close');
  expect(button).toHaveAttribute('aria-expanded', 'true');
  expect(menu).toHaveAttribute('aria-hidden', 'false');
  links.forEach((link) => expect(link).toHaveAttribute('tabindex', '0'));

  await userEvent.click(links[0]!);
  expect(button).toHaveTextContent('Menu');
  expect(menu).toHaveAttribute('aria-hidden', 'true');
});
