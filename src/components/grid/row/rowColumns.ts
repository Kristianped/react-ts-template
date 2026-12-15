import type { Breakpoint } from '@/types';

import type { RowColumnsTheme, RowColumns, RowColumnsBreakpoints } from './types.ts';

const rowColumnsTheme: RowColumnsTheme = {
  auto: 'row-columns-auto',
  '1': 'row-columns-1',
  '2': 'row-columns-2',
  '3': 'row-columns-3',
  '4': 'row-columns-4',
  '5': 'row-columns-5',
  '6': 'row-columns-6',
};
const rowColumnsBreakpoints: RowColumnsBreakpoints = {
  xs: {
    auto: 'xs:row-columns-auto',
    '1': 'xs:row-columns-1',
    '2': 'xs:row-columns-2',
    '3': 'xs:row-columns-3',
    '4': 'xs:row-columns-4',
    '5': 'xs:row-columns-5',
    '6': 'xs:row-columns-6',
  },
  sm: {
    auto: 'sm:row-columns-auto',
    '1': 'sm:row-columns-1',
    '2': 'sm:row-columns-2',
    '3': 'sm:row-columns-3',
    '4': 'sm:row-columns-4',
    '5': 'sm:row-columns-5',
    '6': 'sm:row-columns-6',
  },
  md: {
    auto: 'md:row-columns-auto',
    '1': 'md:row-columns-1',
    '2': 'md:row-columns-2',
    '3': 'md:row-columns-3',
    '4': 'md:row-columns-4',
    '5': 'md:row-columns-5',
    '6': 'md:row-columns-6',
  },
  lg: {
    auto: 'lg:row-columns-auto',
    '1': 'lg:row-columns-1',
    '2': 'lg:row-columns-2',
    '3': 'lg:row-columns-3',
    '4': 'lg:row-columns-4',
    '5': 'lg:row-columns-5',
    '6': 'lg:row-columns-6',
  },
  xl: {
    auto: 'xl:row-columns-auto',
    '1': 'xl:row-columns-1',
    '2': 'xl:row-columns-2',
    '3': 'xl:row-columns-3',
    '4': 'xl:row-columns-4',
    '5': 'xl:row-columns-5',
    '6': 'xl:row-columns-6',
  },
  '2xl': {
    auto: '2xl:row-columns-auto',
    '1': '2xl:row-columns-1',
    '2': '2xl:row-columns-2',
    '3': '2xl:row-columns-3',
    '4': '2xl:row-columns-4',
    '5': '2xl:row-columns-5',
    '6': '2xl:row-columns-6',
  },
  '3xl': {
    auto: '3xl:row-columns-auto',
    '1': '3xl:row-columns-1',
    '2': '3xl:row-columns-2',
    '3': '3xl:row-columns-3',
    '4': '3xl:row-columns-4',
    '5': '3xl:row-columns-5',
    '6': '3xl:row-columns-6',
  },
};

export const rowColumnsClass = (rowColumns: RowColumns) => rowColumnsTheme[rowColumns];
export const breakpointRowColumns = (breakpoint: Breakpoint, rowColumns?: RowColumns) =>
  rowColumns ? rowColumnsBreakpoints[breakpoint][rowColumns] : '';
