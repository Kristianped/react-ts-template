import type {
  AlignItemsType,
  AlignSelfType,
  BreakpointTheme,
  JustifyContentType,
  NumberRange,
  TransformArray,
  TransformRecordWithBreakpoints,
  Union2Tuple,
} from '@/types';

export type RowColumns = 'auto' | NumberRange<1, 7>;
export type RowColumnsTheme = TransformArray<Union2Tuple<RowColumns>, 'row-columns'>;
export type RowColumnsBreakpoints = TransformRecordWithBreakpoints<RowColumnsTheme>;

export type Gap = NumberRange<0, 13>;
type GapArray = Union2Tuple<Gap>;
export type GapTheme = TransformArray<GapArray, 'g'>;
export type GapBreakpoints = TransformRecordWithBreakpoints<GapTheme>;
export type HorizontalGapTheme = TransformArray<GapArray, 'gx'>;
export type HorizontalGapBreakpoints = TransformRecordWithBreakpoints<HorizontalGapTheme>;
export type VerticalGapTheme = TransformArray<GapArray, 'gy'>;
export type VerticalGapBreakpoints = TransformRecordWithBreakpoints<VerticalGapTheme>;

type BreakpointValue = {
  rowColumns?: RowColumns;
  gap?: Gap;
  horizontalGap?: Gap;
  verticalGap?: Gap;
};

export type RowProps = {
  justifyContent?: JustifyContentType;
  alignItems?: AlignItemsType;
  alignSelf?: AlignSelfType;
  rowColumns?: RowColumns;
  gap?: Gap;
  horizontalGap?: Gap;
  verticalGap?: Gap;
} & BreakpointTheme<BreakpointValue>;
export type RowTheme = string;
