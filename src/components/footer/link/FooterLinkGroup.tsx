import type { ThemedComponentProps } from '@/types';
import { classNames, resolveDataTheme, resolveProps, useResolveTheme } from '@/utils';

import { useFooterContext } from '../FooterContext.tsx';
import { footerTheme } from '../theme.ts';
import type { FooterLinkGroupTheme } from '../types.ts';
import { FooterLinkContext } from './FooterLinkContext.tsx';

type Props = ThemedComponentProps<FooterLinkGroupTheme, 'ul'> & {
  direction?: 'horizontal' | 'vertical';
};

export const FooterLinkGroup = (props: Props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useFooterContext();
  const { ref, direction = 'horizontal', className, children, ...rest } = resolveProps(props);

  const theme = useResolveTheme(footerTheme.linkGroup, rootTheme?.linkGroup, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);

  const isHorizontal = direction === 'horizontal';
  const classes = classNames(
    theme.base,
    className,
    { hstack: isHorizontal },
    { vstack: !isHorizontal }
  );

  return (
    <FooterLinkContext.Provider value={{ theme: props.theme, dataTheme }}>
      <ul ref={ref} data-theme={dataTheme} className={classes} {...rest}>
        {children}
      </ul>
    </FooterLinkContext.Provider>
  );
};
FooterLinkGroup.displayName = 'FooterLinkGroup';
