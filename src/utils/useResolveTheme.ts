import type { DataTheme } from '@/types';

import { clone } from './clone.ts';
import { deepMergeStrings } from './deepMerge.ts';
import { isTruthy, isNonBlankString } from './is';
import { useDeepCompareMemo } from './useDeepCompareMemo.ts';

export const useResolveTheme = <T>(
  ...input: Parameters<typeof mergeThemes<T>>
): ReturnType<typeof mergeThemes<T>> => useDeepCompareMemo(() => mergeThemes(...input), input);

const mergeThemes = <T>(base: T, ...custom: unknown[]): T => {
  const customArray = custom.length === 0 ? [] : custom.filter(isTruthy);
  const baseTheme = clone(base);

  if (customArray.length) {
    return deepMergeStrings(baseTheme, ...customArray) as T;
  }

  return baseTheme;
};

export const resolveDataTheme = (
  ...dataThemes: Array<DataTheme | undefined>
): DataTheme | undefined => dataThemes.findLast(isNonBlankString);
