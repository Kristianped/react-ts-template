import type { AlignItems, AlignItemsType } from '@/types';

const align: AlignItems = {
  none: '',
  start: 'items-start',
  end: 'items-end',
  'end-safe': 'items-end-safe',
  center: 'items-center',
  'center-safe': 'items-center-safe',
  stretch: 'items-stretch',
  baseline: 'items-baseline',
  'baseline-last': 'items-baseline-last',
};

export const alignItems = (key: AlignItemsType) => align[key];
