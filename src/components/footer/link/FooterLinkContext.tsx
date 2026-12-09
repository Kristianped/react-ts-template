import { createContext, useContext } from 'react';

import type { ThemeProps } from '@/types';
import { isUndefined } from '@/utils';

import type { FooterLinkGroupTheme } from '../types.ts';

export type FooterLinkContextValue = ThemeProps<FooterLinkGroupTheme>;
export const FooterLinkContext = createContext<FooterLinkContextValue | undefined>(undefined);
export const useFooterLinkContext = (): FooterLinkContextValue => {
  const context = useContext(FooterLinkContext);

  if (isUndefined(context)) return { theme: undefined, dataTheme: undefined };

  return context;
};
