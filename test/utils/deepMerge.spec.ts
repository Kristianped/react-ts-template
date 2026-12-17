import { expect, test } from 'vitest';

import { deepMergeStrings } from '@/utils';

test('deeply merges nested objects', () => {
  const base = {
    theme: {
      colors: { primary: 'blue', neutral: 'gray' },
      spacing: { small: 4 },
    },
  };
  const override = {
    theme: {
      colors: { primary: 'red' },
      radius: { small: 2 },
    },
  };

  expect(deepMergeStrings(base, override)).toEqual({
    theme: {
      colors: { primary: 'blue red', neutral: 'gray' },
      spacing: { small: 4 },
      radius: { small: 2 },
    },
  });
});

test('merges string properties while trimming whitespace and removing duplicates', () => {
  expect(
    deepMergeStrings(
      { className: 'foo   bar foo', title: 'base' },
      { className: ' bar baz baz ', title: '  ' },
    ),
  ).toEqual({
    className: 'foo bar baz',
    title: 'base',
  });
});

test('handles direct string arguments', () => {
  expect(deepMergeStrings('foo bar', 'bar baz', ' foo qux ')).toBe('foo bar baz qux');
});

test('combines arrays and applies the default merge behavior for other values', () => {
  expect(
    deepMergeStrings(
      { items: [1, 2], count: 1, enabled: false },
      { items: [2, 3], count: 2, enabled: true },
    ),
  ).toEqual({
    items: [1, 2, 2, 3],
    count: 2,
    enabled: true,
  });
});

test('does not mutate merge inputs', () => {
  const base = { nested: { value: 'foo', kept: true }, items: [1] };
  const override = { nested: { value: 'bar' }, items: [2] };

  const merged = deepMergeStrings(base, override);

  expect(base).toEqual({ nested: { value: 'foo', kept: true }, items: [1] });
  expect(override).toEqual({ nested: { value: 'bar' }, items: [2] });
  expect(merged).not.toBe(base);
  expect(merged).not.toBe(override);
});
