import type { ReactNode } from 'react';

export type IntroProviderProps = { children: ReactNode };

export type IntroState = {
  /** True once the loader has started revealing the page (motion spec m0). */
  done: boolean;
  complete: () => void;
};
