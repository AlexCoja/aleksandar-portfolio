import { render } from '@testing-library/react';
import type { ReactElement, ReactNode } from 'react';
import { ThemeProvider } from 'styled-components';
import { IntroContext, type IntroState } from '@/providers/intro-provider';
import { theme } from '@/styles/theme';

const INTRO_DONE: IntroState = { done: true, complete: () => {} };

/** Render with the theme and the intro state (by default: the loader has finished). */
export const renderWithTheme = (ui: ReactElement, intro: IntroState = INTRO_DONE) => {
  const wrapper = ({ children }: { children: ReactNode }) => (
    <ThemeProvider theme={theme}>
      <IntroContext.Provider value={intro}>{children}</IntroContext.Provider>
    </ThemeProvider>
  );
  return render(ui, { wrapper });
};
