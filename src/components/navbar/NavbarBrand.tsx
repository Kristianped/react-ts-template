import type { MouseEvent } from 'react';

import type { ThemeProps } from '@/types';
import {
  classNames,
  Polymorphic,
  resolveDataTheme,
  resolveProps,
  usePolymorphic,
  useResolveTheme,
} from '@/utils';

import { useNavbarContext } from './NavbarContext.tsx';
import { navbarTheme } from './theme.ts';
import type { NavbarBrandTheme } from './types.ts';

type Props = ThemeProps<NavbarBrandTheme> & { href?: string };

export const NavbarBrand = Polymorphic<Props, 'a'>((props) => {
  const { theme: rootTheme, dataTheme: rootDataTheme, closeMenu } = useNavbarContext();
  const { ref, as, children, className, onClick, ...restProps } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'a');

  const theme = useResolveTheme(navbarTheme.brand, rootTheme?.brand, props.theme);
  const dataTheme = resolveDataTheme(rootDataTheme, props.dataTheme);
  const classes = classNames(theme.base, className);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    closeMenu();
    onClick?.(event);
  };

  return (
    <Component ref={ref} data-theme={dataTheme} className={classes} onClick={handleClick} {...rest}>
      {children}
    </Component>
  );
}, 'NavbarBrand');
