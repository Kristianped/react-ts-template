import type { ThemeProps } from '@/types';
import {
  classNames,
  Polymorphic,
  resolveDataTheme,
  resolveProps,
  usePolymorphic,
  useResolveTheme,
} from '@/utils';

import { usePopoverContext } from './PopoverContext.tsx';
import { popoverTheme } from './theme.ts';
import type { PopoverBodyTheme } from './types.ts';

type Props = ThemeProps<PopoverBodyTheme>;

export const PopoverBody = Polymorphic<Props, 'div'>((props) => {
  const { theme: rootTheme, dataTheme: rootDt } = usePopoverContext();
  const { ref, as, className, children, ...restProps } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'div');

  const theme = useResolveTheme(popoverTheme.body, rootTheme?.body, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme, className);

  return (
    <Component ref={ref} data-theme={dataTheme} className={classes} {...rest}>
      {children}
    </Component>
  );
}, 'PopoverBody');
