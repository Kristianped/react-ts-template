import type { JustifyContent, JustifyContentType } from '@/types';

export type NavTheme = {
  root: NavRootTheme;
  item: NavItemTheme;
  link: NavLinkTheme;
}

export type NavRootTheme = {
  base: string;
  navbar: string;
  variant: NavVariant;
  alignment: NavAlignment;
};

export type NavAlignment = {
  none: string;
  vertical: string;
  fill: string;
  justified: string;
};

export type NavVariant = {
  none: string;
  tabs: string;
  underline: string;
}

export type NavItemTheme = {
  base: string;
};

export type NavLinkTheme = {
  base: string;
};
