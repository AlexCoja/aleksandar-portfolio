import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { setDevice } from '@/test/device';
import { renderWithTheme } from '@/test/render';
import { Contact } from './Contact';

const props = {
  prompt: 'Tell me what you want to build.',
  cta: 'Let’s talk',
  email: 'hello@example.com',
  linkedin: 'https://www.linkedin.com/in/example',
  cv: '/cv.pdf',
  name: 'Aleksandar Ličanin',
};

test('the big link and the small one both write an email', () => {
  setDevice({ reducedMotion: true });
  renderWithTheme(<Contact {...props} />);
  expect(screen.getByText(props.prompt)).toBeInTheDocument();
  expect(screen.getByRole('link', { name: 'Let’s talk, send an email' })).toHaveAttribute(
    'href',
    'mailto:hello@example.com',
  );
  expect(screen.getByRole('link', { name: 'Email' })).toHaveAttribute(
    'href',
    'mailto:hello@example.com',
  );
});

test('links to LinkedIn, the CV and GitHub', () => {
  renderWithTheme(<Contact {...props} github="https://github.com/example" />);
  expect(screen.getByRole('link', { name: 'LinkedIn' })).toHaveAttribute('href', props.linkedin);
  expect(screen.getByRole('link', { name: 'CV' })).toHaveAttribute('download');
  const github = screen.getByRole('link', { name: 'GitHub' });
  expect(github).toHaveAttribute('href', 'https://github.com/example');
  expect(github).toHaveAttribute('target', '_blank');
});

test('leaves GitHub out when there is no address', () => {
  renderWithTheme(<Contact {...props} />);
  expect(screen.queryByRole('link', { name: 'GitHub' })).not.toBeInTheDocument();
});
