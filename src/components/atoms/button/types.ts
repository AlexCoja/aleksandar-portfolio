import type { AnchorHTMLAttributes, ReactNode } from 'react';

type ButtonVariant = 'primary' | 'outline';

export type ButtonProps = AnchorHTMLAttributes<HTMLAnchorElement> & {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  /** Open in a new tab. */
  external?: boolean;
};

export type StyledButtonProps = { $variant: ButtonVariant };
