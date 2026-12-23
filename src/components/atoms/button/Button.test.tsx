import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { theme } from '@/styles/theme';
import { renderWithTheme } from '@/test/render';
import { Button } from './Button';

test('is a link, filled by default', () => {
  renderWithTheme(<Button href="#contact">Start a project</Button>);
  const link = screen.getByRole('link', { name: 'Start a project' });
  expect(link).toHaveAttribute('href', '#contact');
  expect(link).not.toHaveAttribute('target');
  expect(link).toHaveStyle({ background: theme.colors.ink, color: theme.colors.white });
});

test('outline variant has ink text', () => {
  renderWithTheme(
    <Button href="#projects" variant="outline">
      Projects
    </Button>,
  );
  expect(screen.getByRole('link')).toHaveStyle({ color: theme.colors.ink });
});

test('external opens a new tab safely', () => {
  renderWithTheme(
    <Button href="https://example.com" external>
      Open
    </Button>,
  );
  expect(screen.getByRole('link')).toHaveAttribute('target', '_blank');
  expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
});

test('passes other link attributes on', () => {
  renderWithTheme(
    <Button href="/cv.pdf" download>
      Download CV
    </Button>,
  );
  expect(screen.getByRole('link')).toHaveAttribute('download');
});
