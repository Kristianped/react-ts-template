import { useState } from 'react';

import type { ThemedComponentProps } from '@/types';
import { classNames, useResolveTheme, resolveProps } from '@/utils';

import { NavbarContext } from './NavbarContext.tsx';
import { navbarTheme } from './theme.ts';
import type { NavbarTheme, Expand, NavbarRootTheme, NavbarPlacement } from './types.ts';

type PlacementType = keyof NavbarPlacement;
type Props = ThemedComponentProps<NavbarTheme, 'nav'> & {
  expand?: Expand;
  border?: boolean;
  placement?: PlacementType;
  fluid?: boolean;
};

const resolveExpand = (theme: NavbarRootTheme, expand: Expand) => {
  if (expand === true) return theme.expand;
  else if (expand === false) return '';
  else return expand + ':' + theme.expand;
};

export const Navbar = (props: Props) => {
  const {
    ref,
    expand = true,
    border,
    placement,
    fluid,
    children,
    className,
    ...restProps
  } = resolveProps(props);

  const [isMenuOpen, setMenuIsOpen] = useState<boolean>(false);
  const [isCollapsing, setIsCollapsing] = useState<boolean>(false);

  const theme = useResolveTheme(navbarTheme.root, props.theme?.root);
  const dataTheme = props.dataTheme;
  const navClasses = classNames(
    theme.base,
    resolveExpand(theme, expand),
    border && theme.border,
    placement ?? '',
    className
  );
  const divClasses = classNames(theme.inner.base, theme.inner.fluid[fluid ? 'on' : 'off']);

  const openMenu = () => {
    setMenuIsOpen(true);
    setIsCollapsing(true);
    setTimeout(() => setIsCollapsing(false), 350);
  };
  const closeMenu = () => {
    setMenuIsOpen(false);
    setIsCollapsing(true);
    setTimeout(() => setIsCollapsing(false), 350);
  };
  const closeMenuImmediately = () => setMenuIsOpen(false);

  return (
    <NavbarContext.Provider
      value={{
        theme: props.theme,
        dataTheme,
        isMenuOpen,
        isCollapsing,
        openMenu,
        closeMenu,
        closeMenuImmediately,
      }}
    >
      <nav ref={ref} data-theme={dataTheme} className={navClasses} {...restProps}>
        <div data-theme={dataTheme} className={divClasses}>
          {children}
        </div>
      </nav>
    </NavbarContext.Provider>
  );
};

Navbar.displayName = 'Navbar';
