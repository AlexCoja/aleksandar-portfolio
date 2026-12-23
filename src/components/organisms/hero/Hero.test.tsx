import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { setDevice } from '@/test/device';
import { renderWithTheme } from '@/test/render';
import { Hero } from './Hero';

const props = {
  name: { first: 'Aleksandar', last: 'Ličanin' },
  fullName: 'Aleksandar Ličanin',
  role: 'Full-stack engineer',
  photo: '/images/portrait.jpg',
  statement: 'I design, build and lead web products.',
  facts: [
    { label: 'EU citizen' },
    { label: 'Available', mobile: 'Available' },
    { label: 'Banja Luka, working remotely', mobile: 'Remote' },
  ],
};

test('introduces the person, with the full name as one heading', () => {
  setDevice({ reducedMotion: true });
  renderWithTheme(<Hero {...props} />);
  expect(screen.getByRole('heading', { level: 1, name: 'Aleksandar Ličanin' })).toBeVisible();
  // Search engines read the text itself, so the two lines must not run together.
  expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent('Aleksandar Ličanin');
  expect(screen.getByText(props.role)).toBeInTheDocument();
  expect(screen.getByText(props.statement)).toBeInTheDocument();
  expect(screen.getByRole('img', { name: 'Portrait of Aleksandar Ličanin' })).toBeInTheDocument();
});

test('leads to contact and projects', () => {
  setDevice({ reducedMotion: true });
  renderWithTheme(<Hero {...props} />);
  expect(screen.getByRole('link', { name: 'Start a project' })).toHaveAttribute('href', '#contact');
  expect(screen.getByRole('link', { name: 'See what I can build' })).toHaveAttribute(
    'href',
    '#projects',
  );
});

test('has a shorter text for mobile only where one is given', () => {
  renderWithTheme(<Hero {...props} />);
  expect(screen.getByText('Remote')).toBeInTheDocument();
  expect(screen.getByText('Banja Luka, working remotely')).toBeInTheDocument();
  expect(screen.getAllByText('Available')).toHaveLength(1);
  expect(screen.getAllByText('EU citizen')).toHaveLength(1);
});
