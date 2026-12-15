import { BREAKPOINTS } from '@/constants.ts';
import type { Breakpoint, BreakpointProps, BreakpointTheme } from '@/types';

import { hasKey, isObject, isString } from '../is';
import { Predicate } from '../predicate.ts';

export const isBreakpoint = (value: unknown): value is Breakpoint => {
  return isString(value) && !!BREAKPOINTS.find((x) => x === value);
};

export const isBreakpointProps = (value: unknown): value is BreakpointProps => {
  const hasBreakpoint = (value: unknown) =>
    hasKey(value, 'breakpoint') && isBreakpoint(value.breakpoint);

  return Predicate.all(isObject, hasBreakpoint).test(value);
};

type Extractor<T> = (breakpoint: Breakpoint, value?: T) => string;
export const extractBreakpointTheme = <T>(value: BreakpointTheme<T>, extractor: Extractor<T>) =>
  BREAKPOINTS.map((breakpoint) => {
    if (hasKey(value, breakpoint)) return extractor(breakpoint, value[breakpoint]);
    return '';
  }).join(' ');
