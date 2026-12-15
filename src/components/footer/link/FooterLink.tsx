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

import { useFooterContext } from '../FooterContext.tsx';
import { footerTheme } from '../theme.ts';
import type { FooterLinkTheme } from '../types.ts';
import { useFooterLinkContext } from './FooterLinkContext.tsx';

type Props = ThemeProps<FooterLinkTheme> & {
  href?: string;
  disabled?: boolean;
  color?: ForegroundColor;
  colorHover?: ForegroundColor;
  colorFocus?: ForegroundColor;
  colorDisabled?: ForegroundColor;
};

export const FooterLink = Polymorphic<Props, 'a', 'li'>((props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useFooterContext();
  const { theme: groupTheme, dataTheme: groupDt } = useFooterLinkContext();
  const {
    ref,
    as,
    disabled = false,
    color,
    colorHover,
    colorFocus,
    colorDisabled,
    className,
    style,
    children,
    ...restProps
  } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'a');

  const theme = useResolveTheme(
    footerTheme.linkGroup.link,
    rootTheme?.linkGroup?.link,
    groupTheme?.link,
    props.theme
  );
  const dataTheme = resolveDataTheme(rootDt, groupDt, props.dataTheme);

  const listClasses = classNames(theme.base, className);
  const classes = classNames(theme.href, { disabled: disabled });
  const css = resolveColorVariables(
    style,
    { name: '--footer-link-color', color },
    { name: '--footer-link-color-hover', color: colorHover },
    { name: '--footer-link-color-focus-ring', color: colorFocus },
    { name: '--footer-link-color-disabled', color: colorDisabled }
  );

  return (
    <li ref={ref} data-theme={dataTheme} className={listClasses}>
      <Component data-theme={dataTheme} className={classes} style={css} {...rest}>
        {children}
      </Component>
    </li>
  );
}, 'FooterLink');
