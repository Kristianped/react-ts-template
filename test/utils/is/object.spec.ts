import { expect, test } from 'vitest';

import {
  hasKey,
  hasPromiseApi,
  isEmptyObject,
  isError,
  isNativePromise,
  isNonEmptyObject,
  isObject,
  isPlainObject,
  isPromise,
  isRegex,
  isValidDate,
  isDate,
} from '@/utils';

const object = { key: 'value' };
const emptyObject = {};
const objectWithNullProto = Object.create(null);
const array: string[] = [ 'value' ];
const emptyArray: string[] = [ ];
const map = new Map([['key', 'value']]);
const emptyMap = new Map();
const set = new Set(['value']);
const emptySet = new Set();
const date = new Date();
const regex = new RegExp(/\w/);

test('identifies object values including functions but excluding null', () => {
  expect(isObject(object)).toBe(true);
  expect(isObject(emptyObject)).toBe(true);
  expect(isObject(objectWithNullProto)).toBe(true);
  expect(isObject(array)).toBe(true);
  expect(isObject(emptyArray)).toBe(true);
  expect(isObject(map)).toBe(true);
  expect(isObject(emptyMap)).toBe(true);
  expect(isObject(set)).toBe(true);
  expect(isObject(emptySet)).toBe(true);
  expect(isObject(date)).toBe(true);
  expect(isObject(regex)).toBe(true);
  expect(isObject(() => {})).toBe(true);
  expect(isObject(null)).toBe(false);
  expect(isObject(undefined)).toBe(false);
  expect(isObject('value')).toBe(false);
});

test('identifies empty objects', () => {
  expect(isEmptyObject(emptyObject)).toBe(true);
  expect(isEmptyObject(objectWithNullProto)).toBe(true);
  expect(isEmptyObject(emptyArray)).toBe(true);

  // Set, Map, Date and Regexp stores their values in internal slots and
  // Object.keys() returns an empty array for them, so they are considered empty objects.
  expect(isEmptyObject(map)).toBe(true);
  expect(isEmptyObject(emptyMap)).toBe(true);
  expect(isEmptyObject(set)).toBe(true);
  expect(isEmptyObject(emptySet)).toBe(true);
  expect(isEmptyObject(date)).toBe(true);
  expect(isEmptyObject(regex)).toBe(true);

  expect(isEmptyObject(object)).toBe(false);
  expect(isEmptyObject(array)).toBe(false);
});

test('identifies non-empty objects', () => {
  expect(isNonEmptyObject(object)).toBe(true);
  expect(isNonEmptyObject(array)).toBe(true);

  expect(isNonEmptyObject(map)).toBe(false);
  expect(isNonEmptyObject(emptyMap)).toBe(false);
  expect(isNonEmptyObject(set)).toBe(false);
  expect(isNonEmptyObject(emptySet)).toBe(false);
  expect(isNonEmptyObject(date)).toBe(false);
  expect(isNonEmptyObject(regex)).toBe(false);

  expect(isNonEmptyObject(emptyObject)).toBe(false);
  expect(isNonEmptyObject(objectWithNullProto)).toBe(false);
  expect(isNonEmptyObject(emptyArray)).toBe(false);
});

test('hasKey checks only own enumerable properties', () => {
  const value = Object.assign(Object.create(object), { own: true });

  expect(hasKey(object, 'key')).toBe(true);
  expect(hasKey(object, 'missing')).toBe(false);
  expect(hasKey(array, '0')).toBe(true);
  expect(hasKey(array, '1')).toBe(false);
  expect(hasKey(value, 'own')).toBe(true);
  expect(hasKey(value, 'key')).toBe(false);
  expect(hasKey({ own: true }, 'missing')).toBe(false);
});

test('identifies plain objects and rejects built-in or iterable values', () => {
  expect(isPlainObject(object)).toBe(true);
  expect(isPlainObject(emptyObject)).toBe(true);
  expect(isPlainObject(objectWithNullProto)).toBe(true);

  expect(isPlainObject(array)).toBe(false);
  expect(isPlainObject(map)).toBe(false);
  expect(isPlainObject(set)).toBe(false);
  expect(isPlainObject(date)).toBe(false);
  expect(isPlainObject(regex)).toBe(false);

  class Example {
    value = 1;
  }
  expect(isPlainObject(new Example())).toBe(false);
});

test('identifies dates and validates them', () => {
  expect(isDate(new Date('2024-01-01'))).toBe(true);
  expect(isDate('2024-01-01')).toBe(false);
  expect(isValidDate(new Date('2024-01-01'))).toBe(true);
  expect(isValidDate(new Date('invalid'))).toBe(false);
});

test('identifies errors and regular expressions', () => {
  expect(isError(new Error('failure'))).toBe(true);
  expect(isError({ message: 'failure' })).toBe(false);
  expect(isRegex(/foo/gi)).toBe(true);
  expect(isRegex(new RegExp('foo'))).toBe(true);
  expect(isRegex('foo')).toBe(false);
});

test('identifies native and then/catch promise-like values', () => {
  const native = Promise.resolve(1);
  const promiseLike = {
    then: () => promiseLike,
    catch: () => promiseLike,
  };

  expect(isNativePromise(native)).toBe(true);
  expect(isNativePromise({})).toBe(false);
  expect(hasPromiseApi(promiseLike)).toBe(true);
  expect(hasPromiseApi({ then: () => undefined })).toBe(false);
  expect(isPromise(native)).toBe(true);
  expect(isPromise(promiseLike)).toBe(true);
  expect(isPromise({ value: 1 })).toBe(false);
});
