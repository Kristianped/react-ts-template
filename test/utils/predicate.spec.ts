import { expect, test, vi } from 'vitest';

import { Predicate } from '@/utils';

test('of returns the same Predicate instance and wraps functions', () => {
  const predicate = Predicate.of<number>((value) => value > 10);

  expect(Predicate.of(predicate)).toBe(predicate);
  expect(predicate.test(11)).toBe(true);
  expect(predicate.test(10)).toBe(false);
});

test('tests every and some array values', () => {
  const isPositive = Predicate.of<number>((value) => value > 0);

  expect(isPositive.every([1, 2, 3])).toBe(true);
  expect(isPositive.every([1, 0, 3])).toBe(false);
  expect(isPositive.some([0, -1, 2])).toBe(true);
  expect(isPositive.some([0, -1])).toBe(false);
});

test('and combines predicates and short-circuits', () => {
  const first = vi.fn((value: number) => value > 0);
  const second = vi.fn((value: number) => value % 2 === 0);
  const predicate = Predicate.and(first, second);

  expect(predicate.test(4)).toBe(true);
  expect(predicate.test(-2)).toBe(false);
  expect(first).toHaveBeenCalledTimes(2);
  expect(second).toHaveBeenCalledTimes(1);

  const instance = Predicate.of(first).and(second);
  expect(instance.test(6)).toBe(true);
});

test('all combines predicates and rejects an empty array', () => {
  const isPositive = (value: number) => value > 0;
  const isEven = (value: number) => value % 2 === 0;

  expect(Predicate.all(isPositive, isEven).test(4)).toBe(true);
  expect(Predicate.all(isPositive, isEven).test(3)).toBe(false);
  expect(Predicate.all(isPositive).test(1)).toBe(true);
  expect(() => Predicate.all()).toThrow(TypeError);
  expect(() => Predicate.all()).toThrow('Invalid predicate array');
});

test('all short-circuits after the first false predicate', () => {
  const first = vi.fn((value: number) => value > 0);
  const second = vi.fn((value: number) => value % 2 === 0);

  expect(Predicate.all(first, second).test(-2)).toBe(false);
  expect(first).toHaveBeenCalledTimes(1);
  expect(second).not.toHaveBeenCalled();
});

test('or combines predicates and short-circuits', () => {
  const first = vi.fn((value: number) => value > 0);
  const second = vi.fn((value: number) => value === 0);
  const predicate = Predicate.or(first, second);

  expect(predicate.test(1)).toBe(true);
  expect(predicate.test(0)).toBe(true);
  expect(predicate.test(-1)).toBe(false);
  expect(second).toHaveBeenCalledTimes(2);

  const instance = Predicate.of(first).or(second);
  expect(instance.test(1)).toBe(true);
});

test('any combines predicates and rejects an empty array', () => {
  const isNegative = (value: number) => value < 0;
  const isPositive = (value: number) => value > 0;

  expect(Predicate.any(isNegative, isPositive).test(-1)).toBe(true);
  expect(Predicate.any(isNegative, isPositive).test(1)).toBe(true);
  expect(Predicate.any(isNegative, isPositive).test(0)).toBe(false);
  expect(Predicate.any(isPositive).test(1)).toBe(true);
  expect(() => Predicate.any()).toThrow(TypeError);
  expect(() => Predicate.any()).toThrow('Invalid predicate array');
});

test('any short-circuits after the first true predicate', () => {
  const first = vi.fn((value: number) => value > 0);
  const second = vi.fn((value: number) => value === 0);

  expect(Predicate.any(first, second).test(1)).toBe(true);
  expect(first).toHaveBeenCalledTimes(1);
  expect(second).not.toHaveBeenCalled();
});

test('not negates a predicate', () => {
  const isPositive = Predicate.of<number>((value) => value > 0);
  const isNotPositive = isPositive.not();

  expect(isNotPositive.test(-1)).toBe(true);
  expect(isNotPositive.test(0)).toBe(true);
  expect(isNotPositive.test(1)).toBe(false);
});
