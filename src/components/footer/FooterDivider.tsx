import type { BorderColor, ThemedComponentProps } from '@/types';
import {
  classNames,
  resolveColorVariables,
  resolveDataTheme,
  resolveProps,
  useResolveTheme,
} from '@/utils';

import { useFooterContext } from './FooterContext.tsx';
import { footerTheme } from './theme.ts';
import { type FooterDividerTheme } from './types.ts';

type DividerProps = {
  border?: BorderColor;
};
type Props = ThemedComponentProps<FooterDividerTheme, 'hr', DividerProps>;

export const FooterDivider = (props: Props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useFooterContext();
  const { ref, border, className, style, ...rest } = resolveProps(props);

  const theme = useResolveTheme(footerTheme.divider, rootTheme?.divider, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme.base, className);
  const css = resolveColorVariables(style, { name: '--footer-divider-color', border });

  return <hr ref={ref} data-theme={dataTheme} className={classes} style={css} {...rest} />;
};
