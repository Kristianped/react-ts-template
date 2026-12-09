import type { ForegroundColor, ThemedComponentProps } from '@/types';
import {
  classNames,
  resolveColorVariables,
  resolveDataTheme,
  resolveProps,
  useResolveTheme,
} from '@/utils';

import { useFooterContext } from './FooterContext.tsx';
import { footerTheme } from './theme.ts';
import type { FooterSectionTheme } from './types.ts';

type SectionProps = {
  row?: boolean;
  color?: ForegroundColor;
};
type Props = ThemedComponentProps<FooterSectionTheme, 'section', SectionProps>;
export const FooterSection = (props: Props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useFooterContext();
  const {
    ref,
    row = false,
    color,
    className,
    style,
    children,
    ...rest
  } = resolveProps(props);

  const theme = useResolveTheme(footerTheme.section, rootTheme?.section, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme.inner.base, theme.inner.row[row ? 'on' : 'off'], className);
  const css = resolveColorVariables(style, {name: '--footer-section-color', color})

  return (
    <section ref={ref} className={theme.base} style={css} {...rest}>
      <div data-theme={dataTheme} className={classes}>
        {children}
      </div>
    </section>
  );
};
