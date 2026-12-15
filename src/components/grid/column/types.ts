import type {
  AlignSelfType,
  BreakpointTheme,
  NumberRange,
  TransformArray,
  TransformRecordWithBreakpoints,
  Union2Tuple,
} from '@/types';

export type Size = NumberRange<1, 13> | 'auto';
export type ColumnSize = Size | 'default';
export type SizeTheme = { default: 'column' } & TransformArray<Union2Tuple<Size>, 'column'>;
export type SizeBreakpoints = TransformRecordWithBreakpoints<SizeTheme>;

export type Offset = NumberRange<1, 12>;
export type OffsetTheme = TransformArray<Union2Tuple<Offset>, 'offset'>;
export type OffsetBreakpoints = TransformRecordWithBreakpoints<OffsetTheme>;

export type ColumnTheme = string;

type BreakpointValue = {
  size?: ColumnSize;
  offset?: Offset;
};

export type ColumnProps = {
  size?: ColumnSize;
  offset?: Offset;
  alignSelf?: AlignSelfType;
} & BreakpointTheme<BreakpointValue>;
