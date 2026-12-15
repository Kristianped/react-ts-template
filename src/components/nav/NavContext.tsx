import { createContext, useContext } from 'react';

import type { ThemeProps } from '@/types';
import { isUndefined } from '@/utils';

import type { NavTheme } from './types.ts';

export type NavContextValue = ThemeProps<NavTheme>;
export const NavContext = createContext<NavContextValue | undefined>(undefined);
export const useNavContext = () => {
  const context = useContext(NavContext);

  if (isUndefined(context)) {
    throw new Error('useNavContext can only be used inside the NavContext provider');
  }
  return context;
};
