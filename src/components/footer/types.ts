import type { StyleState } from '@/types';

export type FooterTheme = {
  root: FooterRootTheme;
  brand: FooterBrandTheme;
  copyright: FooterCopyrightTheme;
  divider: FooterDividerTheme;
  icon: FooterIconTheme;
  linkGroup: FooterLinkGroupTheme;
  section: FooterSectionTheme;
  title: FooterTitleTheme;
};

export type FooterRootTheme = {
  base: string;
  inner: {
    base: string;
    fluid: StyleState;
  };
};

export type FooterBrandTheme = {
  base: string;
};

export type FooterCopyrightTheme = {
  base: string;
  link: string;
  text: string;
};

export type FooterDividerTheme = {
  base: string;
};

export type FooterIconTheme = {
  base: string;
  icon: string;
};

export type FooterLinkTheme = {
  base: string;
  href: string;
};

export type FooterLinkGroupTheme = {
  base: string;
  link: FooterLinkTheme;
};

export type FooterSectionTheme = {
  base: string;
  inner: {
    base: string;
    row: StyleState;
  };
};

export type FooterTitleTheme = {
  base: string;
};
