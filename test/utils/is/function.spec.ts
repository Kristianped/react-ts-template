import { expect, test } from 'vitest';

import {
  isAsyncFunction,
  isAsyncGeneratorFunction,
  isFunction,
  isGeneratorFunction,
} from '@/utils';

test('identifies regular functions', () => {
  function declared(value: number) {
    return value;
  }
  const arrow = (value: number) => value;
  const bound = declared.bind(null, 1);

  expect(isFunction(declared)).toBe(true);
  expect(isFunction(arrow)).toBe(true);
  expect(isFunction(bound)).toBe(true);
  expect(isFunction({})).toBe(false);
  expect(isFunction(null)).toBe(false);
  expect(isFunction('function')).toBe(false);
});

test('identifies async functions', async () => {
  async function asyncDeclared() {
    return 1;
  }
  const asyncArrow = async () => 2;

  expect(isAsyncFunction(asyncDeclared)).toBe(true);
  expect(isAsyncFunction(asyncArrow)).toBe(true);
  expect(isAsyncFunction(() => 1)).toBe(false);
  expect(isAsyncFunction(undefined)).toBe(false);

  expect(await asyncDeclared()).toBe(1);
  expect(await asyncArrow()).toBe(2);
});

test('distinguishes async functions from regular and generator functions', () => {
  function* syncGenerator() {
    yield 1;
  }

  async function* asyncGenerator() {
    yield 1;
  }

  const asyncFunction = async () => 1;

  expect(isAsyncFunction(syncGenerator)).toBe(false);
  expect(isAsyncFunction(asyncGenerator)).toBe(false);
  expect(isAsyncFunction(asyncFunction)).toBe(true);
});

test('identifies generator functions', () => {
  function* syncGenerator() {
    yield 1;
  }

  const syncGeneratorExpression = function* () {
    yield 1;
  };

  async function* asyncGenerator() {
    yield 1;
  }

  expect(isGeneratorFunction(syncGenerator)).toBe(true);
  expect(isGeneratorFunction(syncGeneratorExpression)).toBe(true);
  expect(isGeneratorFunction(asyncGenerator)).toBe(false);
  expect(isGeneratorFunction(() => 1)).toBe(false);
});

test('identifies async generator functions', () => {
  async function* asyncGenerator() {
    yield 1;
  }

  const asyncGeneratorExpression = async function* () {
    yield 1;
  };

  function* syncGenerator() {
    yield 1;
  }

  expect(isAsyncGeneratorFunction(asyncGenerator)).toBe(true);
  expect(isAsyncGeneratorFunction(asyncGeneratorExpression)).toBe(true);
  expect(isAsyncGeneratorFunction(syncGenerator)).toBe(false);
  expect(isAsyncGeneratorFunction(async () => 1)).toBe(false);
});
