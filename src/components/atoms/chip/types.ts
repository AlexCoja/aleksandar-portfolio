import type { ReactNode } from 'react';

export type ChipProps = {
  children: ReactNode;
  /** Core technology: filled yellow. */
  core?: boolean;
};

export type StyledChipProps = { $core: boolean };
