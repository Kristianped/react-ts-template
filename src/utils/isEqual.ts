import { isArray, isDate, isObject, isRegex } from './is';

export const isEqual = (a: unknown, b: unknown): boolean => {
  const seen = new WeakMap<object, WeakMap<object, true>>();

  const mark = (x: object, y: object): boolean => {
    let m = seen.get(x);

    if (m) {
      if (m.has(y)) {
        return true;
      }
    } else {
      m = new WeakMap();
      seen.set(x, m);
    }
    m.set(y, true);
    return false;
  };

  const compare = (x: any, y: any): boolean => {
    if (x === y) return true;
    if (typeof x !== typeof b) return false;
    if (!isObject(x) || !isObject(y)) return false;
    if (mark(x, y)) return true;

    if (isDate(x) && isDate(y)) return x.getTime() === y.getTime();
    if (isRegex(x) && isRegex(y)) return x.source === y.source && x.flags === y.flags;

    if (isArray(x)) {
      if (!isArray(y)) return false;
      if (x.length !== y.length) return false;

      for (let i = 0; i < x.length; i++) {
        if (!compare(x[i], y[i])) return false;
      }
      return true;
    }

    const xo = x as Record<PropertyKey, unknown>;
    const yo = y as Record<PropertyKey, unknown>;
    let countX = 0;

    for (const key in xo) {
      if (!Object.hasOwn(xo, key)) continue;
      countX++;

      if (!Object.hasOwn(yo, key)) return false;
      if (!compare(xo[key], yo[key])) return false;
    }

    const xs = Object.getOwnPropertySymbols(xo);

    for (let i = 0; i < xs.length; i++) {
      const s = xs[i];
      countX++;
      if (!Object.hasOwn(yo, s)) return false;
      if (!compare(xo[s], yo[s])) return false;
    }

    let countY = 0;
    const ys = Object.getOwnPropertySymbols(yo);

    for (const key in yo) {
      if (!Object.hasOwn(yo, key)) continue;
      countY++;
    }
    countY += ys.length;

    return countX === countY;
  };

  return compare(a, b);
};
