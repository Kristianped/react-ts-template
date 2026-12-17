import type { TypeOf } from '@/types';

import {
  constructorName,
  isAsyncFunction,
  isAsyncGeneratorFunction,
  isAsyncGeneratorObject,
  isAsyncIterable,
  isDate,
  isError,
  isGeneratorFunction,
  isGeneratorObject,
  isIterable,
  isRegexp,
  nameOf,
} from './utils.ts';

export const typeOf = <T>(val: T): TypeOf<T> => {
  if (val === undefined) return 'undefined' as TypeOf<T>;
  if (val === null) return 'null' as TypeOf<T>;

  const type = typeof val;
  switch (type) {
    case 'boolean':
      return 'boolean' as TypeOf<T>;
    case 'string':
      return 'string' as TypeOf<T>;
    case 'number':
      return 'number' as TypeOf<T>;
    case 'symbol':
      return 'symbol' as TypeOf<T>;
    case 'function': {
      if (isGeneratorFunction(val)) return 'generatorfunction' as TypeOf<T>;
      if (isAsyncGeneratorFunction(val)) return 'asyncgeneratorfunction' as TypeOf<T>;
      if (isAsyncFunction(val)) return 'asyncfunction' as TypeOf<T>;
      return 'function' as TypeOf<T>;
    }
  }

  if (Array.isArray(val)) return 'array' as TypeOf<T>;
  if (isDate(val)) return 'date' as TypeOf<T>;
  if (isError(val)) return 'error' as TypeOf<T>;
  if (isRegexp(val)) return 'regexp' as TypeOf<T>;

  const ctorName = constructorName(val);
  if (ctorName) {
    switch (ctorName) {
      case 'Object':
        return 'object' as TypeOf<T>;
      case 'Array':
        return 'array' as TypeOf<T>;
      case 'Symbol':
        return 'symbol' as TypeOf<T>;
      case 'Promise':
        return 'promise' as TypeOf<T>;
      case 'Map':
        return 'map' as TypeOf<T>;
      case 'Set':
        return 'set' as TypeOf<T>;
      case 'WeakMap':
        return 'weakmap' as TypeOf<T>;
      case 'WeakSet':
        return 'weakset' as TypeOf<T>;
    }
  }

  if (isAsyncGeneratorObject(val)) return 'asyncgenerator' as TypeOf<T>;
  if (isGeneratorObject(val)) return 'generator' as TypeOf<T>;

  const name = nameOf(val);
  switch (name) {
    case '[object Object]': {
      if (ctorName && ctorName !== 'Object')
        return ctorName.toLowerCase().replace(/\s/g, '') as TypeOf<T>;

      return 'object' as TypeOf<T>;
    }
    case '[object Map Iterator]':
      return 'mapiterator' as TypeOf<T>;
    case '[object Set Iterator]':
      return 'setiterator' as TypeOf<T>;
    case '[object String Iterator]':
      return 'stringiterator' as TypeOf<T>;
    case '[object Array Iterator]':
      return 'arrayiterator' as TypeOf<T>;
  }

  if (isAsyncIterable(val)) return 'asynciterable' as TypeOf<T>;
  if (isIterable(val)) return 'iterable' as TypeOf<T>;

  return name.slice(8, -1).toLowerCase().replace(/\s/g, '') as TypeOf<T>;
};
