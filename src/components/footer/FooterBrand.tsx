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
import { type FooterBrandTheme } from './types.ts';

type Props = ThemeProps<FooterBrandTheme> & {
  href?: string;
  alt?: string;
  src?: string;
  srcSet?: string;
  name?: string;
  color?: ForegroundColor;
};

export const FooterBrand = Polymorphic<Props, 'a'>((props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useFooterContext();
  const { ref, as, alt, src, srcSet, name, color, className, style, children, ...restProps } =
    resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'a');

  const theme = useResolveTheme(footerTheme.brand, rootTheme?.brand, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme.base, className);
  const css = resolveColorVariables(style, { name: '--footer-brand-color', color });

  return (
    <Component ref={ref} data-theme={dataTheme} className={classes} style={css} {...rest}>
      {(src || srcSet) && <img data-theme={dataTheme} alt={alt} src={src} srcSet={srcSet} />}
      {name && <span data-theme={dataTheme}>{name}</span>}
      {children}
    </Component>
  );
}, 'FooterBrand');
