import type { TransformKeyWithBreakpoints } from '@/types';

import type { ColumnTheme } from './column/types.ts';
import type { RowTheme } from './row/types.ts';

export type ContainerType = TransformKeyWithBreakpoints<'container'> & {
  default: 'container';
  fluid: 'container-fluid';
};
export type ContainerTheme = string;

export type GridTheme = {
  container: ContainerTheme;
  row: RowTheme;
  column: ColumnTheme;
};
