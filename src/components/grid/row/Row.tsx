import type { ThemedComponentProps } from '@/types';
import {
  classNames,
  resolveDataTheme,
  resolveProps,
  useResolveTheme,
  alignItems,
  alignSelf,
  justifyContent,
} from '@/utils';

import { useGridContext } from '../GridContext.tsx';
import { gridTheme } from '../theme.ts';
import type { RowTheme, RowProps } from './types.ts';
import { resolveBreakpointClasses, resolveGapClasses, resolveRowColumnClass } from './utils.ts';

type Props = ThemedComponentProps<RowTheme, 'div', RowProps>;

export const Row = (props: Props) => {
  const { theme: rootTheme, dataTheme: rootDt } = useGridContext();
  const {
    ref,
    justifyContent: justifyContentType = 'none',
    alignItems: alignItemsType = 'none',
    alignSelf: alignSelfType = 'none',
    rowColumns,
    gap,
    horizontalGap,
    verticalGap,
    className,
    children,
    ...rest
  } = resolveProps(props);

  const theme = useResolveTheme(gridTheme.row, rootTheme?.row, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);

  const classes = classNames(
    theme,
    justifyContent(justifyContentType),
    alignItems(alignItemsType),
    alignSelf(alignSelfType),
    resolveRowColumnClass(rowColumns),
    resolveGapClasses(gap, horizontalGap, verticalGap),
    resolveBreakpointClasses(props),
    className
  );

  return (
    <div ref={ref} data-theme={dataTheme} className={classes} {...rest}>
      {children}
    </div>
  );
};
