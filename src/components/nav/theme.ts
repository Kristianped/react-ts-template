import type { NavTheme } from './types.ts';

export const navTheme: NavTheme = {
  root: {
    base: 'nav me-auto',
    navbar: 'navbar-nav',
    variant: {
      none: '',
      tabs: 'nav-tabs',
      underline: 'nav-underline',
    },
    alignment: {
      none: '',
      vertical: 'flex-col',
      fill: 'nav-fill',
      justified: 'nav-justified',
    },
  },
  item: {
    base: 'nav-item',
  },
  link: {
    base: 'nav-link',
  },
};
