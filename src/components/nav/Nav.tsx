import { useNullableNavbarContext } from '@/components/navbar';
import type { JustifyContentType, ThemeProps } from '@/types';
import {
  resolveDataTheme,
  resolveProps,
  classNames,
  Polymorphic,
  usePolymorphic,
  isTruthy,
  useResolveTheme,
  justifyContent,
} from '@/utils';

import { NavContext } from './NavContext.tsx';
import { navTheme } from './theme.ts';
import type { NavTheme, NavAlignment, NavVariant } from './types.ts';

type AlignmentType = keyof NavAlignment;
type VariantType = keyof NavVariant;
type Props = ThemeProps<NavTheme> & {
  variant?: VariantType;
  alignment?: AlignmentType;
  justify?: JustifyContentType;
};

export const Nav = Polymorphic<Props, 'ul'>((props) => {
  const {
    ref,
    as,
    variant = 'none',
    alignment = 'none',
    justify = 'none',
    className,
    children,
    ...restProps
  } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'ul');
  const navbarContext = useNullableNavbarContext();
  const isNavbarContext = isTruthy(navbarContext);

  const theme = useResolveTheme(navTheme.root, props.theme?.root);
  const dataTheme = resolveDataTheme(navbarContext?.dataTheme, props.dataTheme);

  const navClasses = classNames(
    theme.base,
    isNavbarContext ? theme.navbar : '',
    isNavbarContext ? '' : theme.variant[variant],
    isNavbarContext ? '' : theme.alignment[alignment],
    isNavbarContext ? '' : justifyContent(justify),
    className
  );

  return (
    <NavContext.Provider value={{ theme: props.theme, dataTheme }}>
      <Component ref={ref} data-theme={dataTheme} className={navClasses} {...rest}>
        {children}
      </Component>
    </NavContext.Provider>
  );
}, 'Nav');
