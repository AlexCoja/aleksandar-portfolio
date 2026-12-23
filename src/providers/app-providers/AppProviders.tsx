'use client';

import { ThemeProvider } from 'styled-components';
import { GlobalStyle } from '@/styles/global';
import { theme } from '@/styles/theme';
import { IntroProvider } from '../intro-provider';
import { SmoothScroll } from '../smooth-scroll';
import { StyledComponentsRegistry } from '../styled-components-registry';
import type { AppProvidersProps } from './types';

/** Everything the app needs around its pages, outermost first. */
export const AppProviders = ({ children }: AppProvidersProps) => {
  return (
    <StyledComponentsRegistry>
      <ThemeProvider theme={theme}>
        <GlobalStyle />
        <IntroProvider>
          <SmoothScroll>{children}</SmoothScroll>
        </IntroProvider>
      </ThemeProvider>
    </StyledComponentsRegistry>
  );
};
