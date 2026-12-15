import type { ThemedComponentProps } from '@/types';
import { classNames, useResolveTheme, resolveProps, resolveDataTheme } from '@/utils';

import { useNavbarContext } from './NavbarContext.tsx';
import { navbarTheme } from './theme.ts';
import type { NavbarCollapseTheme } from './types.ts';

type Props = ThemedComponentProps<NavbarCollapseTheme, 'div'>;

export const NavbarCollapse = (props: Props) => {
  const {
    theme: rootTheme,
    dataTheme: rootDataTheme,
    isMenuOpen,
    isCollapsing,
  } = useNavbarContext();
  const { ref, className, children, ...restProps } = resolveProps(props);

  const theme = useResolveTheme(navbarTheme.collapse, rootTheme?.collapse, props.theme);
  const dataTheme = resolveDataTheme(rootDataTheme, props.dataTheme);
  const classes = classNames(
    theme.base,
    isMenuOpen ? theme.collapsed : '',
    isCollapsing ? theme.collapsing : '',
    className
  );

  return (
    <div ref={ref} data-theme={dataTheme} className={classes} {...restProps}>
      {children}
    </div>
  );
};

NavbarCollapse.displayName = 'NavbarCollapse';
