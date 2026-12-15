import { type MouseEvent } from 'react';

import { useNullableNavbarContext } from '@/components/navbar';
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
import type { NavLinkTheme } from './types.ts';

type Props = ThemeProps<NavLinkTheme> & {
  active?: boolean;
  disabled?: boolean;
  href?: string;
};

export const NavLink = Polymorphic<Props, 'a'>((props) => {
  const { theme: rootTheme, dataTheme: rootDataTheme } = useNavContext();
  const navbarContext = useNullableNavbarContext();
  const { ref, as, active, disabled, children, className, onClick, ...restProps } =
    resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'a');

  const theme = useResolveTheme(navTheme.link, rootTheme?.link, props.theme);
  const dataTheme = resolveDataTheme(rootDataTheme, props.dataTheme);
  const classes = classNames(theme.base, { active: active }, { disabled: disabled }, className);

  const handleClick = (event: MouseEvent<HTMLAnchorElement>) => {
    navbarContext?.closeMenu();
    onClick?.(event);
  };

  return (
    <Component
      ref={ref}
      data-theme={dataTheme}
      className={classes}
      aria-disabled={disabled}
      onClick={handleClick}
      {...rest}
    >
      {children}
    </Component>
  );
}, 'NavLink');
