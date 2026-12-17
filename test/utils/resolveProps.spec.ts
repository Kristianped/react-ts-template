import { expect, test } from 'vitest';

import { omit, resolveProps } from '@/utils';

test('omit returns the original object when no paths are provided', () => {
  const input = { id: 1, name: 'item' };

  expect(omit(input)).toBe(input);
});

test('omit removes a single own property', () => {
  const input = { id: 1, name: 'item', enabled: true };

  expect(omit(input, 'name')).toEqual({ id: 1, enabled: true });
  expect(input).toEqual({ id: 1, name: 'item', enabled: true });
});

test('omit removes multiple properties', () => {
  const input = { id: 1, name: 'item', enabled: true, extra: 'value' };

  expect(omit(input, 'name', 'extra')).toEqual({ id: 1, enabled: true });
});

test('omit leaves missing properties unchanged', () => {
  const input = { id: 1, name: 'item' };

  expect(omit(input, 'missing')).toBe(input);
  expect(omit(input, 'missing', 'alsoMissing')).toBe(input);
});

test('omit ignores inherited properties', () => {
  const inherited = { inherited: true };
  const input = Object.assign(Object.create(inherited), { id: 1, own: true });

  expect(omit(input, 'missing')).toBe(input);
  expect(omit(input, 'own')).toEqual({ id: 1 });
});

test('resolveProps removes theme and dataTheme props', () => {
  const input = {
    id: 1,
    theme: 'dark',
    dataTheme: 'cupcake',
    className: 'item',
  };

  expect(resolveProps(input)).toEqual({
    id: 1,
    className: 'item',
  });
});

test('resolveProps removes all responsive breakpoint props', () => {
  const input = {
    id: 1,
    xs: true,
    sm: 'small',
    md: 2,
    lg: false,
    xl: 'wide',
    '2xl': 'extra-wide',
    '3xl': 'ultra-wide',
    children: 'content',
  };

  expect(resolveProps(input)).toEqual({
    id: 1,
    children: 'content',
  });
});

test('resolveProps preserves unrelated props and does not mutate input', () => {
  const input = {
    ref: null,
    className: 'base',
    style: { color: 'red' },
    theme: 'light',
  };

  const resolved = resolveProps(input);

  expect(resolved).toEqual({
    ref: null,
    className: 'base',
    style: { color: 'red' },
  });
  expect(resolved).not.toBe(input);
  expect(input).toEqual({
    ref: null,
    className: 'base',
    style: { color: 'red' },
    theme: 'light',
  });
});
