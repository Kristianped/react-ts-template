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
import type { PopoverTitleTheme } from './types.ts';

type Props = ThemeProps<PopoverTitleTheme>;

export const PopoverTitle = Polymorphic<Props, 'h3'>((props) => {
  const { theme: rootTheme, dataTheme: rootDt } = usePopoverContext();
  const { ref, as, className, children, ...restProps } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'h3');

  const theme = useResolveTheme(popoverTheme.title, rootTheme?.title, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme, className);

  return (
    <Component ref={ref} data-theme={dataTheme} className={classes} {...rest}>
      {children}
    </Component>
  );
}, 'PopoverTitle');
