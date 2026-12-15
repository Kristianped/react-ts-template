import { BsFillBadgeAdFill } from '@react-icons/bootstrap-icons';
import type { ComponentProps, FunctionComponent } from 'react';

import type { ForegroundColor, ThemeProps } from '@/types';
import {
  classNames,
  Polymorphic,
  resolveColorVariables,
  resolveDataTheme,
  resolveProps,
  usePolymorphic,
  useResolveTheme,
} from '@/utils';

import { useFooterContext } from './FooterContext.tsx';
import { footerTheme } from './theme.ts';
import { type FooterIconTheme } from './types.ts';

type Props = ThemeProps<FooterIconTheme> & {
  icon?: FunctionComponent<ComponentProps<'svg'>>;
  ariaLabel?: string;
  href?: string;
  color?: ForegroundColor;
  colorHover?: ForegroundColor;
};

export const FooterIcon = Polymorphic<Props, 'a', 'div'>((props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useFooterContext();
  const {
    ref,
    as,
    ariaLabel,
    icon: Icon = BsFillBadgeAdFill,
    color,
    colorHover,
    className,
    style,
    ...restProps
  } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'a');

  const theme = useResolveTheme(footerTheme.icon, rootTheme?.icon, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme.base, className);
  const css = resolveColorVariables(
    style,
    { name: '--footer-icon-color', color },
    { name: '--footer-icon-color-hover', color: colorHover }
  );

  return (
    <div ref={ref} data-theme={dataTheme}>
      <Component
        aria-label={ariaLabel}
        data-theme={dataTheme}
        className={classes}
        style={css}
        {...rest}
      >
        <Icon data-theme={dataTheme} className={theme.icon} />
      </Component>
    </div>
  );
}, 'FooterIcon');
