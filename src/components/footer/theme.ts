import type { FooterTheme } from './types.ts';

export const footerTheme: FooterTheme = {
  root: {
    base: 'footer',
    inner: {
      base: '',
      fluid: {
        on: 'container-fluid',
        off: 'container',
      },
    },
  },
  brand: {
    base: 'footer-brand',
  },
  copyright: {
    base: 'footer-copyright',
    link: 'footer-copyright-link',
    text: '',
  },
  divider: {
    base: 'footer-divider',
  },
  icon: {
    base: 'footer-icon',
    icon: '',
  },
  linkGroup: {
    base: 'footer-link-group',
    link: {
      base: 'flex',
      href: 'footer-link',
    },
  },
  section: {
    base: 'footer-section',
    inner: {
      base: 'py-3',
      row: {
        on: 'row',
        off: '',
      },
    },
  },
  title: {
    base: 'footer-title',
  },
};
