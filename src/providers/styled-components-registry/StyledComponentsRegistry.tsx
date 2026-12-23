'use client';

import { useServerInsertedHTML } from 'next/navigation';
import { useState } from 'react';
import { ServerStyleSheet, StyleSheetManager } from 'styled-components';
import type { StyledComponentsRegistryProps } from './types';

/**
 * Collects styled-components CSS during server rendering and injects it into <head>,
 * so the first paint is styled (no flash of unstyled content).
 */
export const StyledComponentsRegistry = ({ children }: StyledComponentsRegistryProps) => {
  const [sheet] = useState(() => new ServerStyleSheet());

  useServerInsertedHTML(() => {
    const styles = sheet.getStyleElement();
    sheet.instance.clearTag();
    return styles;
  });

  if (typeof window !== 'undefined') return children;

  return <StyleSheetManager sheet={sheet.instance}>{children}</StyleSheetManager>;
};
