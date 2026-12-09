import type { JustifyContent, JustifyContentType, } from '@/types';

const justify: JustifyContent = {
  none: '',
  start: 'justify-start',
  end: 'justify-end',
  'end-safe': 'justify-end-safe',
  center: 'justify-center',
  'center-safe': 'justify-center-safe',
  stretch: 'justify-stretch',
  normal: 'justify-normal',
  between: 'justify-between',
  around: 'justify-around',
  evenly: 'justify-evenly',
  baseline: 'justify-baseline',
};

export const justifyContent = (key: JustifyContentType) => justify[key];
