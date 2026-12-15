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
import { type FooterCopyrightTheme } from './types.ts';

type Props = ThemeProps<FooterCopyrightTheme> & {
  by: string;
  year?: number;
  href?: string;
  color?: ForegroundColor;
  linkColor?: ForegroundColor;
  linkColorHover?: ForegroundColor;
  linkColorFocus?: ForegroundColor;
};
const fullYear = new Date().getFullYear();
export const FooterCopyright = Polymorphic<Props, 'a', 'div'>((props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useFooterContext();
  const {
    ref,
    as,
    by,
    year = fullYear,
    color,
    linkColor,
    linkColorHover,
    linkColorFocus,
    className,
    style,
    ...restProps
  } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'a');

  const theme = useResolveTheme(footerTheme.copyright, rootTheme?.copyright, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme.base, className);
  const css = resolveColorVariables(
    style,
    { name: '--footer-copyright-color', color },
    { name: '--footer-copyright-link-color', color: linkColor },
    { name: '--footer-copyright-link-color-hover', color: linkColorHover },
    { name: '--footer-copyright-link-color-focus-ring', color: linkColorFocus }
  );

  return (
    <div ref={ref} data-theme={dataTheme} className={classes} style={css}>
      © {year}
      <Component data-theme={dataTheme} className={theme.link} {...rest}>
        <span data-theme={dataTheme} className={theme.text}>
          {by}
        </span>
      </Component>
    </div>
  );
}, 'FooterCopyright');
