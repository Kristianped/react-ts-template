import { expect, test } from 'vitest';

import { isEqual } from '@/utils';

test('compares primitive values', () => {
  expect(isEqual(42, 42)).toBe(true);
  expect(isEqual('value', 'value')).toBe(true);
  expect(isEqual(true, true)).toBe(true);
  expect(isEqual(null, null)).toBe(true);
  expect(isEqual(undefined, undefined)).toBe(true);
  expect(isEqual(42, '42')).toBe(false);
  expect(isEqual(false, true)).toBe(false);
});

test('compares arrays in order and validates their length', () => {
  expect(isEqual([1, 'two', { enabled: true }], [1, 'two', { enabled: true }])).toBe(true);
  expect(isEqual([1, 2], [1, 3])).toBe(false);
  expect(isEqual([1, 2], [1, 2, 3])).toBe(false);
  expect(isEqual([1, 2], '1,2')).toBe(false);
});

test('compares plain objects without considering inherited properties', () => {
  expect(isEqual({ id: 1, nested: { enabled: true } }, { id: 1, nested: { enabled: true } })).toBe(
    true,
  );
  expect(isEqual({ id: 1 }, { id: 2 })).toBe(false);
  expect(isEqual({ id: 1 }, { id: 1, extra: true })).toBe(false);

  const inherited = { inherited: true };
  const value = Object.create(inherited);
  value.own = true;

  expect(isEqual(value, { own: true })).toBe(true);
});

test('compares symbol-keyed own properties', () => {
  const key = Symbol('key');

  expect(isEqual({ [key]: 'value' }, { [key]: 'value' })).toBe(true);
  expect(isEqual({ [key]: 'value' }, { [key]: 'other' })).toBe(false);
  expect(isEqual({ [key]: 'value' }, { [Symbol('key')]: 'value' })).toBe(false);
});

test('compares dates and regular expressions', () => {
  expect(isEqual(new Date('2024-01-01'), new Date('2024-01-01'))).toBe(true);
  expect(isEqual(new Date('2024-01-01'), new Date('2024-01-02'))).toBe(false);
  expect(isEqual(/foo/g, /foo/g)).toBe(true);
  expect(isEqual(/foo/g, /foo/i)).toBe(false);
  expect(isEqual(/foo/g, 'foo')).toBe(false);
});

test('handles circular references', () => {
  const first: { name: string; self?: unknown } = { name: 'first' };
  first.self = first;

  const second: { name: string; self?: unknown } = { name: 'first' };
  second.self = second;

  expect(isEqual(first, second)).toBe(true);
  expect(isEqual(first, { name: 'first', self: {} })).toBe(false);
});
