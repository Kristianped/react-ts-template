import { BREAKPOINTS } from '@/constants.ts';
import type { WithoutThemeProps } from '@/types';

import { hasKey, isUndefined } from './is';

export const resolveProps = <T extends object>(props: T): WithoutThemeProps<T> => {
  return omit(props, 'theme', 'dataTheme', ...BREAKPOINTS);
};

/**
 * Create an object composed of the own and inherited enumerable properties of
 * `object` that are not omitted
 *
 * @param object The source object
 * @param paths The property names to omit
 * @return the new object
 *
 * @example
 *
 * const obj = { a: 1, b: 3, c: 9 };
 * omit(obj, 'a', 'c') => { b: 3 }
 */
export const omit = <T extends object, K extends string[]>(
  object: T,
  ...paths: K
): Pick<T, Exclude<keyof T, K[number]>> => {
  if (paths.length === 0) return object;
  else if (paths.length === 1) {
    const key = paths[0];

    if (hasKey(object, key)) {
      const { [key]: _, ...rest } = object;
      return rest;
    }

    return object;
  } else {
    const key = paths.shift();

    if (!isUndefined(key) && hasKey(object, key)) {
      const { [key]: _, ...rest } = object;
      // @ts-ignore
      return omit(rest, ...paths);
    }

    return omit(object, ...paths);
  }
};
