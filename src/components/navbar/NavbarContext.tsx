import { createContext, useContext } from 'react';

import type { ThemeProps } from '@/types';
import type { NavbarTheme } from './types.ts';

export type NavbarContextValue = {
  isMenuOpen: boolean;
  isCollapsing: boolean;
  openMenu: () => void;
  closeMenu: () => void;
  closeMenuImmediately: () => void;
} & ThemeProps<NavbarTheme>;

export const NavbarContext = createContext<NavbarContextValue | undefined>(undefined);

export const useNullableNavbarContext = (): NavbarContextValue | undefined => {
  return useContext(NavbarContext);
};

export const useNavbarContext = (): NavbarContextValue | never => {
  const context = useNullableNavbarContext();

  if (!context) {
    throw new Error('useNavbarContext can only be used inside the NavbarContext provider');
  }
  return context;
};


