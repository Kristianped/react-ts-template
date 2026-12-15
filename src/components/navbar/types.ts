import type { StyleState, Breakpoint } from '@/types';

export type NavbarTheme = {
  root: NavbarRootTheme;
  brand: NavbarBrandTheme;
  collapse: NavbarCollapseTheme;
  toggle: NavbarToggleTheme;
};

export type NavbarPlacement = {
  'sticky-top': string;
  'sticky-bottom': string;
  'fixed-top': string;
  'fixed-bottom': string;
};

export type NavbarRootTheme = {
  base: string;
  expand: string;
  border: string;
  inner: {
    base: string;
    fluid: StyleState;
  };
};

export type NavbarBrandTheme = {
  base: string;
};

export type NavbarCollapseTheme = {
  base: string;
  collapsed: string;
  collapsing: string;
};

export type NavbarToggleTheme = {
  base: string;
  icon: string;
  title: string;
};

export type Expand = boolean | Breakpoint;
