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
import { type FooterTitleTheme } from './types.ts';

type Props = ThemeProps<FooterTitleTheme> & { title: string; color?: ForegroundColor };

export const FooterTitle = Polymorphic<Props, 'h2'>((props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useFooterContext();
  const { ref, as, title, color, className, style, ...restProps } = resolveProps(props);
  const { Component, rest } = usePolymorphic(as, restProps, 'h2');

  const theme = useResolveTheme(footerTheme.title, rootTheme?.title, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme.base, className);
  const css = resolveColorVariables(style, { name: '--footer-title-color', color });
  console.log('Title style: ' + JSON.stringify(css));

  return (
    <Component ref={ref} data-theme={dataTheme} className={classes} style={css} {...rest}>
      {title}
    </Component>
  );
}, 'FooterTitle');
