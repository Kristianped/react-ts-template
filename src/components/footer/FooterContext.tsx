import { createContext, useContext } from 'react';

import type { ThemeProps } from '@/types';
import { isUndefined } from '@/utils';

import type { FooterTheme } from './types.ts';

export type FooterContextValue = ThemeProps<FooterTheme>;
export const FooterContext = createContext<FooterContextValue | undefined>(undefined);
export const useFooterContext = (): FooterContextValue | never => {
  const context = useContext(FooterContext);

  if (isUndefined(context)) {
    throw new Error('useFooterContext can only be used inside the FooterContext provider');
  }

  return context;
};
