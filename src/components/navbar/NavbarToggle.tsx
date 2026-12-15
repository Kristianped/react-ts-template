import { useInView } from 'react-intersection-observer';

import type { ThemedComponentPropsWithoutRef } from '@/types';
import { classNames, useResolveTheme, resolveProps, resolveDataTheme } from '@/utils';

import { useNavbarContext } from './NavbarContext.tsx';
import { navbarTheme } from './theme.ts';
import type { NavbarToggleTheme } from './types.ts';

type NavbarToggleProps = ThemedComponentPropsWithoutRef<NavbarToggleTheme, 'button'>;

export const NavbarToggle = (props: NavbarToggleProps) => {
  const {
    theme: rootTheme,
    dataTheme: rootDataTheme,
    isMenuOpen,
    openMenu,
    closeMenu,
    closeMenuImmediately,
  } = useNavbarContext();
  const { className, ...rest } = resolveProps(props);

  const theme = useResolveTheme(navbarTheme.toggle, rootTheme?.toggle, props.theme);
  const dataTheme = resolveDataTheme(rootDataTheme, props.dataTheme);
  const classes = classNames(theme.base, className);

  const handleClick = async () => {
    if (!isMenuOpen) openMenu();
    else closeMenu();
  };

  const onChange = (inView: boolean) => {
    if (!inView) closeMenuImmediately();
  };
  const { ref } = useInView({ onChange });

  return (
    <button ref={ref} data-theme={dataTheme} className={classes} onClick={handleClick} {...rest}>
      <span data-theme={dataTheme} className={theme.title}>
        Open menu
      </span>
      <span aria-hidden data-theme={dataTheme} className={theme.icon} />
    </button>
  );
};

NavbarToggle.displayName = 'NavbarToggle';
