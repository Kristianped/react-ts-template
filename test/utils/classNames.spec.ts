import { expect, test } from 'vitest';

import { classNames } from '@/utils';

test('joins string values while trimming and deduplicating names', () => {
  expect(classNames('foo', '', '  bar  ', '  foo', null, undefined, false)).toBe('foo bar');
});

test('ignores falsy values and empty strings', () => {
  expect(classNames('', false, null, undefined, '   ')).toBe('');
});

test('accepts truthy object keys as class names', () => {
  expect(classNames({ foo: true, bar: false, baz: 'yes', qux: 0 })).toBe('foo baz');
});

test('supports nested arrays of class arguments', () => {
  expect(classNames(['foo', ['bar', false], null, ['baz', ' foo ']])).toBe('foo bar baz');
});

test('ignores inherited properties when building classes from objects', () => {
  const inherited = { inheritedClass: true };
  const value = Object.create(inherited);
  value.ownClass = true;
  value.disabled = false;

  expect(classNames(value)).toBe('ownClass');
});

test('uses custom toString results when provided', () => {
  const value = {
    toString: () => 'custom-class',
  };

  expect(classNames(value, 'primary', null)).toBe('custom-class primary');
});
