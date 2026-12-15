import type { ThemeProps } from '@/types';
import {
  classNames,
  Polymorphic,
  resolveDataTheme,
  resolveProps,
  usePolymorphic,
  useResolveTheme,
} from '@/utils';

import { useNavContext } from './NavContext.tsx';
import { navTheme } from './theme.ts';
import type { NavItemTheme } from './types.ts';

type Props = ThemeProps<NavItemTheme>;

export const NavItem = Polymorphic<Props, 'li'>((props) => {
  const { theme: rootTheme, dataTheme: rootDataTheme } = useNavContext();
  const { ref, as, children, className, ...restProps } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'li');

  const theme = useResolveTheme(navTheme.item, rootTheme?.item, props.theme);
  const dataTheme = resolveDataTheme(rootDataTheme, props.dataTheme);
  const classes = classNames(theme.base, className);

  return (
    <Component ref={ref} data-theme={dataTheme} className={classes} {...rest}>
      {children}
    </Component>
  );
}, 'NavItem');
