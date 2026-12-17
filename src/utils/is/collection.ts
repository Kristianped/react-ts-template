import type { NoneEmptyArray } from '@/types';

import { typeOf } from '../typeof';

export const isArray = <T = unknown>(value: unknown): value is Array<T> | ReadonlyArray<T> =>
  Array.isArray(value);

export const isEmptyArray = (value: unknown): value is never[] =>
  isArray(value) && value.length === 0;

export const isNonEmptyArray = <T = unknown, V = unknown>(
  value: T | V[]
): value is NoneEmptyArray<V> => isArray(value) && value.length > 0;

export const isMap = <K = unknown, V = unknown>(value: unknown): value is Map<K, V> =>
  typeOf(value) === 'map';
export const isSet = <T = unknown>(value: unknown): value is Set<T> => typeOf(value) === 'set';
export const isWeakMap = <K extends object = {}, V = unknown>(
  value: unknown
): value is WeakMap<K, V> => typeOf(value) === 'weakmap';
export const isWeakSet = <T extends object = {}>(value: unknown): value is WeakSet<T> =>
  typeOf(value) === 'weakset';

export const isEmptyMap = (value: unknown): value is Map<never, never> =>
  isMap(value) && value.size === 0;
export const isNonEmptyMap = <K = unknown, V = unknown>(value: unknown): value is Map<K, V> =>
  isMap(value) && value.size > 0;

export const isEmptySet = (value: unknown): value is Set<never> => isSet(value) && value.size === 0;
export const isNonEmptySet = <T = unknown>(value: unknown): value is Set<T> =>
  isSet(value) && value.size > 0;

export const isGenerator = (value: unknown): value is Generator => typeOf(value) === 'generator';
export const isAsyncGenerator = (value: unknown): value is AsyncGenerator =>
  typeOf(value) === 'asyncgenerator';

export const isIterable = <T = unknown>(value: unknown): value is Iterable<T> =>
  !!(value && typeof (value as Iterable<T>)[Symbol.iterator] === 'function');
export const isAsyncIterable = <T = unknown>(value: unknown): value is AsyncIterable<T> =>
  !!(value && typeof (value as AsyncIterable<T>)[Symbol.asyncIterator] === 'function');
