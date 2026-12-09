import type { ThemedComponentProps } from '@/types';
import { classNames, resolveDataTheme, resolveProps, useResolveTheme } from '@/utils';

import { usePopoverContext } from './PopoverContext.tsx';
import { popoverTheme } from './theme.ts';
import type { PopoverMenuTheme } from './types.ts';

type Props = ThemedComponentProps<PopoverMenuTheme, 'ul'>;
export const PopoverMenu = (props: Props) => {
  const { theme: rootTheme, dataTheme: rootDt } = usePopoverContext();
  const { ref, className, children, ...rest } = resolveProps(props);

  const theme = useResolveTheme(popoverTheme.menu, rootTheme?.menu, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme, className);

  return (
    <ul ref={ref} data-theme={dataTheme} className={classes} {...rest}>
      {children}
    </ul>
  );
};
