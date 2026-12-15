import { expect, assert, test } from 'vitest';

import { clone } from '@/utils';

test('clone returns primitive values unchanged', () => {
  expect(clone('value')).toBe('value');
  expect(clone(123)).toBe(123);
  expect(clone(false)).toBe(false);
  expect(clone(null)).toBeNull();
  expect(clone(undefined)).toBeUndefined();
});

test('clone creates a deep copy of arrays', () => {
  const input = [1, { count: 2 }, ['nested']];
  const output = clone(input);

  assert.deepEqual(input, output);
  expect(output).not.toBe(input);
  expect(output[1]).not.toBe(input[1]);
  expect(output[2]).not.toBe(input[2]);

  assert.isArray(output);
  assert.lengthOf(output, 3);
  assert.isNumber(output[0]);
  assert.isObject(output[1]);
  assert.isArray(output[2]);

  // @ts-ignore
  output[1].count = 3;
  // @ts-ignore
  output[2].push('changed');

  expect(input[1]).toEqual({ count: 2 });
  expect(input[2]).toEqual(['nested']);
  expect(output[1]).toEqual({ count: 3 });
  expect(output[2]).toEqual(['nested', 'changed']);
});

test('clone creates a deep copy of nested objects', () => {
  const input = {
    id: 1,
    meta: { enabled: true, tags: ['one', 'two'] },
    nested: [{ value: 3 }],
  };
  const output = clone(input);

  expect(output).toEqual(input);
  expect(output).not.toBe(input);
  expect(output.meta).not.toBe(input.meta);
  expect(output.nested).not.toBe(input.nested);
  expect(output.nested[0]).not.toBe(input.nested[0]);

  output.meta.enabled = false;
  output.nested[0].value = 10;

  expect(input.meta.enabled).toBe(true);
  expect(input.nested[0].value).toBe(3);
});

test('clone preserves date values without sharing references', () => {
  const input = new Date('2024-08-15T12:00:00.000Z');
  const output = clone(input);

  expect(output).toBeInstanceOf(Date);
  expect(output).not.toBe(input);
  expect(output.getTime()).toBe(input.getTime());

  output.setUTCFullYear(2025);

  expect(input.getUTCFullYear()).toBe(2024);
});

test('clone handles objects that define a __proto__ property as data', () => {
  const input: Record<string, unknown> = { value: 1 };

  Object.defineProperty(input, '__proto__', {
    value: { polluted: true },
    enumerable: true,
    configurable: true,
    writable: true,
  });

  const output = clone(input);

  expect(output).toEqual(input);
  expect(output).not.toBe(input);
  expect(output.__proto__).toEqual({ polluted: true });
  expect(Object.getPrototypeOf(output)).toBe(Object.prototype);
});
