import type { ThemedComponentProps } from '@/types';
import { classNames, resolveDataTheme, resolveProps, useResolveTheme, alignSelf } from '@/utils';

import { useGridContext } from '../GridContext.tsx';
import { gridTheme } from '../theme.ts';
import type { ColumnProps, ColumnTheme } from './types.ts';
import { sizeClass, offsetClass, resolveBreakpointClasses } from './utils.ts';

type Props = ThemedComponentProps<ColumnTheme, 'div', ColumnProps>;

export const Column = (props: Props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useGridContext();
  const {
    ref,
    size = 'default',
    offset,
    alignSelf: alignSelfType = 'none',
    className,
    children,
    ...rest
  } = resolveProps(props);

  const theme = useResolveTheme(gridTheme.column, rootTheme?.column, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);

  const classes = classNames(
    theme,
    sizeClass(size),
    offsetClass(offset),
    alignSelf(alignSelfType),
    resolveBreakpointClasses(props),
    className
  );

  return (
    <div ref={ref} data-theme={dataTheme} className={classes} {...rest}>
      {children}
    </div>
  );
};
