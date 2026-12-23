import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { renderWithTheme } from '@/test/render';
import { RollLink } from './RollLink';

test('shows the text twice but reads it once', () => {
  renderWithTheme(<RollLink href="#services">Services</RollLink>);
  expect(screen.getAllByText('Services')).toHaveLength(2);
  expect(screen.getByRole('link', { name: 'Services' })).toHaveAttribute('href', '#services');
  expect(screen.getByRole('link')).not.toHaveAttribute('target');
});

test('external opens a new tab safely', () => {
  renderWithTheme(
    <RollLink href="https://example.com" external>
      GitHub
    </RollLink>,
  );
  expect(screen.getByRole('link')).toHaveAttribute('target', '_blank');
  expect(screen.getByRole('link')).toHaveAttribute('rel', 'noopener noreferrer');
});

test('can download a file', () => {
  renderWithTheme(
    <RollLink href="/cv.pdf" download>
      CV
    </RollLink>,
  );
  expect(screen.getByRole('link')).toHaveAttribute('download');
});
