import { typeOf } from '../typeof';
import { isMap, isSet } from './collection.ts';
import { isFunction } from './function.ts';
import { isNull } from './primitive.ts';

export const isObject = (value: unknown): value is object =>
  !isNull(value) && (typeof value === 'object' || isFunction(value));

export const isEmptyObject = <K extends PropertyKey = string>(
  value: unknown
): value is Record<K, never> =>
  isObject(value) && !isMap(value) && !isSet(value) && Object.keys(value).length === 0;

export const isNonEmptyObject = <K extends PropertyKey = string, V = unknown>(
  value: unknown
): value is Record<K, V> =>
  isObject(value) && !isMap(value) && !isSet(value) && Object.keys(value).length > 0;

export const hasKey = <K extends PropertyKey = string, V = unknown>(
  value: unknown,
  key: K
): value is Record<K, V> => isNonEmptyObject(value) && Object.hasOwn(value, key);

export const isPlainObject = <K extends PropertyKey = string, V = unknown>(
  value: unknown
): value is Record<K, V> => {
  if (typeof value !== 'object' || value === null) {
    return false;
  }

  const prototype = Object.getPrototypeOf(value);

  return (
    (prototype === null ||
      prototype === Object.prototype ||
      Object.getPrototypeOf(prototype) === null) &&
    !(Symbol.toStringTag in value) &&
    !(Symbol.iterator in value)
  );
};

export const isDate = (value: unknown): value is Date => typeOf(value) === 'date';
export const isValidDate = (value: unknown): value is Date =>
  isDate(value) && !isNaN(value.valueOf());
export const isError = (value: unknown): value is Error => typeOf(value) === 'error';
export const isRegex = (value: unknown): value is RegExp => typeOf(value) === 'regexp';

export const isNativePromise = <T = unknown>(value: unknown): value is Promise<T> =>
  typeOf(value) === 'promise';
export const hasPromiseApi = <T = unknown>(value: unknown): value is Promise<T> =>
  !!(
    value &&
    typeof (value as any).then === 'function' &&
    typeof (value as any).catch === 'function'
  );
export const isPromise = <T = unknown>(value: unknown): value is Promise<T> =>
  isNativePromise(value) || hasPromiseApi(value);
