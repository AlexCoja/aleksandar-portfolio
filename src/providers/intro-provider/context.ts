import { createContext } from 'react';
import type { IntroState } from './types';

export const IntroContext = createContext<IntroState>({ done: true, complete: () => {} });
