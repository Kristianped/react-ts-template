import { isArray, isDate, isObject } from './is';

export const clone = <T>(input: T): T => {
  if (isObject(input)) {
    if (isDate(input)) return new Date(input.getTime()) as T;

    if (isArray(input)) {
      const out = Array(input.length);
      let k = input.length;

      while (k--) {
        const tmp = input[k];
        out[k] = isObject(tmp) ? clone(tmp) : tmp;
      }
      return out as T;
    }

    const copy = {} as T;

    for (const key in input) {
      const tmp = input[key];

      if (key === '__proto__') {
        Object.defineProperty(copy, key, {
          value: clone(tmp),
          configurable: true,
          enumerable: true,
          writable: true,
        });
      } else {
        copy[key] = isObject(tmp) ? clone(tmp) : tmp;
      }
    }

    return copy;
  }

  return input;
};
