import { createContext, useContext } from 'react';

import type { ThemeProps } from '@/types';
import { isUndefined } from '@/utils';

import type { GridTheme } from './types.ts';

type GridContextValue = ThemeProps<GridTheme>;
export const GridContext = createContext<GridContextValue | undefined>(undefined);
export const useGridContext = (): GridContextValue => {
  const context = useContext(GridContext);

  if (isUndefined(context)) {
    return { theme: undefined, dataTheme: undefined };
  }
  return context;
};
