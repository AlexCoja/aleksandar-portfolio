'use client';

import { useCallback, useMemo, useState } from 'react';
import { IntroContext } from './context';
import type { IntroProviderProps } from './types';

export const IntroProvider = ({ children }: IntroProviderProps) => {
  const [done, setDone] = useState(false);
  const complete = useCallback(() => setDone(true), []);
  const value = useMemo(() => ({ done, complete }), [done, complete]);

  return <IntroContext.Provider value={value}>{children}</IntroContext.Provider>;
};
