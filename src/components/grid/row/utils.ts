import type { Breakpoint } from '@/types';
import { extractBreakpointTheme, isBreakpoint, isNumber, isUndefined } from '@/utils';

import { gapClass, breakpointGap } from './gap.ts';
import { horizontalGapClass, breakpointHorizontalGap } from './gapHorizontal.ts';
import { verticalGapClass, breakpointVerticalGap } from './gapVertical.ts';
import { rowColumnsClass, breakpointRowColumns } from './rowColumns.ts';
import type { Gap, RowProps, RowColumns } from './types.ts';

export const resolveRowColumnClass = (rowColumns?: RowColumns) =>
  rowColumns ? rowColumnsClass(rowColumns) : '';

const resolveGap = (breakpoint?: Breakpoint, gap?: Gap, horizontalGap?: Gap, verticalGap?: Gap) => {
  if (isNumber(gap)) {
    return isBreakpoint(breakpoint) ? breakpointGap(breakpoint, gap) : gapClass(gap);
  }

  if (isNumber(horizontalGap)) {
    if (isNumber(verticalGap)) {
      if (isBreakpoint(breakpoint)) {
        return (
          breakpointHorizontalGap(breakpoint, horizontalGap) +
          ' ' +
          breakpointVerticalGap(breakpoint, verticalGap)
        );
      }
      return horizontalGapClass(horizontalGap) + ' ' + verticalGapClass(verticalGap);
    }

    if (isBreakpoint(breakpoint)) {
      return breakpointHorizontalGap(breakpoint, horizontalGap);
    }

    return horizontalGapClass(horizontalGap);
  }

  if (isNumber(verticalGap)) {
    if (isBreakpoint(breakpoint)) {
      return breakpointVerticalGap(breakpoint, verticalGap);
    }
    return verticalGapClass(verticalGap);
  }

  return '';
};

export const resolveGapClasses = (gap?: Gap, horizontalGap?: Gap, verticalGap?: Gap) =>
  resolveGap(undefined, gap, horizontalGap, verticalGap);

export const resolveBreakpointClasses = (props: RowProps) => {
  return extractBreakpointTheme(props, (breakpoint, value) => {
    if (isUndefined(value)) return '';

    return (
      breakpointRowColumns(breakpoint, value.rowColumns) +
      ' ' +
      resolveGap(breakpoint, value.gap, value.horizontalGap, value.verticalGap)
    );
  });
};
