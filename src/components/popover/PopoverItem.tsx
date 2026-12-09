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
import type { PopoverItemTheme } from './types.ts';

type Props = ThemeProps<PopoverItemTheme>;
export const PopoverItem = Polymorphic<Props, 'a', 'li'>((props) => {
  const { theme: rootTheme, dataTheme: rootDt } = usePopoverContext();
  const { ref, as, className, children, ...restProps } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'a');

  const theme = useResolveTheme(popoverTheme.item, rootTheme?.item, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme.base, className);

  return (
    <li ref={ref} data-theme={dataTheme} className={classes}>
      <Component data-theme={dataTheme} className={theme.details} {...rest}>
        {children}
      </Component>
    </li>
  );
}, 'PopoverItem');
