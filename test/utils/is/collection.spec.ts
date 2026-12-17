import { expect, test } from 'vitest';

import {
  isArray,
  isAsyncGenerator,
  isAsyncIterable,
  isEmptyArray,
  isEmptyMap,
  isEmptySet,
  isGenerator,
  isIterable,
  isMap,
  isNonEmptyArray,
  isNonEmptyMap,
  isNonEmptySet,
  isSet,
  isWeakMap,
  isWeakSet,
} from '@/utils';

test('identifies arrays and empty or non-empty arrays', () => {
  expect(isArray([])).toBe(true);
  expect(isArray([1, 2])).toBe(true);
  expect(isArray({ length: 0 })).toBe(false);

  expect(isEmptyArray([])).toBe(true);
  expect(isEmptyArray([1])).toBe(false);
  expect(isEmptyArray('')).toBe(false);

  expect(isNonEmptyArray([1])).toBe(true);
  expect(isNonEmptyArray([1, 2])).toBe(true);
  expect(isNonEmptyArray([])).toBe(false);
});

test('identifies Map values and empty or non-empty maps', () => {
  const empty = new Map();
  const populated = new Map([['key', 1]]);

  expect(isMap(empty)).toBe(true);
  expect(isMap(populated)).toBe(true);
  expect(isMap({})).toBe(false);

  expect(isEmptyMap(empty)).toBe(true);
  expect(isEmptyMap(populated)).toBe(false);
  expect(isNonEmptyMap(populated)).toBe(true);
  expect(isNonEmptyMap(empty)).toBe(false);
});

test('identifies Set values and empty or non-empty sets', () => {
  const empty = new Set();
  const populated = new Set([1]);

  expect(isSet(empty)).toBe(true);
  expect(isSet(populated)).toBe(true);
  expect(isSet([])).toBe(false);

  expect(isEmptySet(empty)).toBe(true);
  expect(isEmptySet(populated)).toBe(false);
  expect(isNonEmptySet(populated)).toBe(true);
  expect(isNonEmptySet(empty)).toBe(false);
});

test('identifies weak collections', () => {
  const key = {};

  expect(isWeakMap(new WeakMap([[key, 1]]))).toBe(true);
  expect(isWeakMap(new Map([[key, 1]]))).toBe(false);
  expect(isWeakSet(new WeakSet([key]))).toBe(true);
  expect(isWeakSet(new Set([key]))).toBe(false);
});

test('identifies generator objects and async generator objects', () => {
  function* generator() {
    yield 1;
  }

  async function* asyncGenerator() {
    yield 1;
  }

  const sync = generator();
  const async = asyncGenerator();

  expect(isGenerator(sync)).toBe(true);
  expect(isGenerator(async)).toBe(false);
  expect(isAsyncGenerator(async)).toBe(true);
  expect(isAsyncGenerator(sync)).toBe(false);
});

test('identifies synchronous iterable values', () => {
  const iterable = {
    *[Symbol.iterator]() {
      yield 1;
    },
  };

  expect(isIterable(iterable)).toBe(true);
  expect(isIterable([1, 2])).toBe(true);
  expect(isIterable(new Set([1]))).toBe(true);
  expect(isIterable({ value: 1 })).toBe(false);
});

test('identifies asynchronous iterable values', () => {
  const iterable = {
    async *[Symbol.asyncIterator]() {
      yield 1;
    },
  };

  expect(isAsyncIterable(iterable)).toBe(true);
  expect(isAsyncIterable([1, 2])).toBe(false);
  expect(isAsyncIterable({ value: 1 })).toBe(false);
});
