import type { ReactNode } from 'react';

export type RollLinkProps = {
  href: string;
  children: ReactNode;
  /** Open in a new tab. */
  external?: boolean;
  download?: boolean;
};
