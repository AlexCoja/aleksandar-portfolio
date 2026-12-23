import { screen } from '@testing-library/react';
import { expect, test } from 'vitest';
import { renderWithTheme } from '@/test/render';
import { ProfileLinks } from './ProfileLinks';

test('offers the CV as a download and LinkedIn in a new tab', () => {
  renderWithTheme(
    <ProfileLinks
      cvText="Three pages."
      cvHref="/cv.pdf"
      linkedinText="Say hello."
      linkedinHref="https://www.linkedin.com/in/example"
    />,
  );
  expect(screen.getByRole('region', { name: 'CV and LinkedIn' })).toBeInTheDocument();
  expect(screen.getByText('Three pages.')).toBeInTheDocument();
  expect(screen.getByText('Say hello.')).toBeInTheDocument();

  const cv = screen.getByRole('link', { name: 'Download CV' });
  expect(cv).toHaveAttribute('href', '/cv.pdf');
  expect(cv).toHaveAttribute('download');
  const linkedin = screen.getByRole('link', { name: 'Open LinkedIn' });
  expect(linkedin).toHaveAttribute('href', 'https://www.linkedin.com/in/example');
  expect(linkedin).toHaveAttribute('target', '_blank');
});
