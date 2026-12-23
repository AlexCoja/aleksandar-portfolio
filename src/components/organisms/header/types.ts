import type { NavItem } from '@/types/content';

export type HeaderProps = {
  name: string;
  nav: NavItem[];
  linkedin: string;
  cv: string;
};

export type StyledMenuProps = { $open: boolean };
