import type { AlignSelf, AlignSelfType, } from '@/types';

const align: AlignSelf = {
  none: '',
  start: 'self-start',
  end: 'self-end',
  'end-safe': 'self-end-safe',
  center: 'self-center',
  'center-safe': 'self-center-safe',
  stretch: 'self-stretch',
  auto: 'self-auto',
  baseline: 'self-baseline',
  'baseline-last': 'self-baseline-last',
};

export const alignSelf = (key: AlignSelfType) => align[key];
