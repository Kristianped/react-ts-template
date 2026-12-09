import { createContext, useContext } from 'react';

import type { ThemeProps } from '@/types';
import { isUndefined } from '@/utils';

import type { PopoverTheme, PopoverType } from './types.ts';

export type PopoverContextValue = ThemeProps<PopoverTheme> & {
  popoverId: string;
  anchorName: string;
  type: PopoverType;
  delayStart: string;
  delayEnd: string;
};
export const PopoverContext = createContext<PopoverContextValue | undefined>(undefined);
export const usePopoverContext = (): PopoverContextValue | never => {
  const context = useContext(PopoverContext);

  if (isUndefined(context)) {
    throw new Error('usePopoverContext can only be used inside the PopoverContext provider');
  }
  return context;
};
