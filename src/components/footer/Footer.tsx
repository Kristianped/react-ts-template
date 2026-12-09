import { Container } from '@/components/grid';
import type { BackgroundColor, BorderColor, ForegroundColor, ThemedComponentProps } from '@/types';
import {
  classNames,
  resolveProps,
  useResolveTheme,
  isBoolean,
  resolveColorVariables,
} from '@/utils';

import { FooterContext } from './FooterContext.tsx';
import { footerTheme } from './theme.ts';
import type { FooterTheme } from './types.ts';

type FooterProps = {
  fluid?: boolean;
  color?: ForegroundColor;
  background?: BackgroundColor;
  borderColor?: BorderColor | true;
};
type Props = ThemedComponentProps<FooterTheme, 'footer', FooterProps>;

export const Footer = (props: Props) => {
  const {
    ref,
    fluid = false,
    color,
    background: bg,
    borderColor,
    className,
    style,
    children,
    ...restProps
  } = resolveProps(props);

  const theme = useResolveTheme(footerTheme.root, props.theme?.root);
  const dataTheme = props.dataTheme;
  const classes = classNames(theme.base, className);

  const border = isBoolean(borderColor) ? 'muted' : borderColor;
  const css = resolveColorVariables(
    style,
    { name: '--footer-color', color },
    { name: '--footer-color-bg', bg },
    { name: '--footer-border-color', border }
  );

  return (
    <FooterContext.Provider value={{ theme: props.theme, dataTheme }}>
      <footer ref={ref} data-theme={dataTheme} className={classes} style={css} {...restProps}>
        <Container fluid={fluid} dataTheme={dataTheme} className={theme.inner.base}>
          {children}
        </Container>
      </footer>
    </FooterContext.Provider>
  );
};
Footer.displayName = 'Footer';
