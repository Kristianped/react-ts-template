import type { NavbarTheme } from './types.ts';

export const navbarTheme: NavbarTheme = {
  root: {
    base: 'navbar',
    expand: 'navbar-expand',
    border: 'border-be border-border-muted',
    inner: {
      base: '',
      fluid: {
        on: 'container-fluid',
        off: 'container',
      },
    },
  },
  brand: {
    base: 'navbar-brand',
  },
  collapse: {
    base: 'navbar-collapse collapsed',
    collapsed: 'show',
    collapsing: 'collapsing',
  },
  toggle: {
    base: 'navbar-toggler btn btn-icon',
    icon: 'navbar-toggler-icon',
    title: 'sr-only',
  },
};
