import { expect, test } from 'vitest';

import {
  isNull,
  isUndefined,
  isNullOrUndefined,
  isBoolean,
  isFalsy,
  isTruthy,
  isNumber,
  isPositiveNumber,
  isInteger,
  isPositiveInteger,
} from '@/utils';

test('identifies null values', () => {
  expect(isNull(null)).toBe(true);
  expect(isNull(undefined)).toBe(false);
  expect(isNull('foo')).toBe(false);
  expect(isNull({})).toBe(false);
});

test('identifies undefined values', () => {
  expect(isUndefined(undefined)).toBe(true);
  expect(isUndefined(null)).toBe(false);
  expect(isUndefined('foo')).toBe(false);
  expect(isUndefined({})).toBe(false);
});

test('identifies null or undefined values', () => {
  expect(isNullOrUndefined(null)).toBe(true);
  expect(isNullOrUndefined(undefined)).toBe(true);
  expect(isNullOrUndefined('foo')).toBe(false);
  expect(isNullOrUndefined({})).toBe(false);
});

test('identifies boolean values', () => {
  expect(isBoolean(true)).toBe(true);
  expect(isBoolean(false)).toBe(true);

  expect(isBoolean(null)).toBe(false);
  expect(isBoolean(undefined)).toBe(false);
  expect(isBoolean(0)).toBe(false);
  expect(isBoolean(1)).toBe(false);
  expect(isBoolean('foo')).toBe(false);
  expect(isBoolean({})).toBe(false);
});

test('identifies falsy values', () => {
  expect(isFalsy(false)).toBe(true);
  expect(isFalsy(0)).toBe(true);
  expect(isFalsy(0n)).toBe(true);
  expect(isFalsy(NaN)).toBe(true);
  expect(isFalsy('')).toBe(true);
  expect(isFalsy(null)).toBe(true);
  expect(isFalsy(undefined)).toBe(true);

  expect(isFalsy(1)).toBe(false);
  expect(isFalsy('foo')).toBe(false);
  expect(isFalsy({})).toBe(false);
  expect(isFalsy([])).toBe(false);
});

test('identifies truthy values', () => {
  expect(isTruthy(true)).toBe(true);
  expect(isTruthy(1)).toBe(true);
  expect(isTruthy('foo')).toBe(true);
  expect(isTruthy({})).toBe(true);
  expect(isTruthy([])).toBe(true);

  expect(isTruthy(false)).toBe(false);
  expect(isTruthy(0)).toBe(false);
  expect(isTruthy(NaN)).toBe(false);
  expect(isTruthy('')).toBe(false);
  expect(isTruthy(null)).toBe(false);
  expect(isTruthy(undefined)).toBe(false);
});

test('identifies number values', () => {
  expect(isNumber(0)).toBe(true);
  expect(isNumber(1)).toBe(true);
  expect(isNumber(-1)).toBe(true);
  expect(isNumber(2 ** 53)).toBe(true);
  expect(isNumber(-(2 ** 53))).toBe(true);
  expect(isNumber(NaN)).toBe(true);
  expect(isNumber(Infinity)).toBe(true);

  expect(isNumber('foo')).toBe(false);
  expect(isNumber({})).toBe(false);
  expect(isNumber([])).toBe(false);
  expect(isNumber(null)).toBe(false);
  expect(isNumber(undefined)).toBe(false);
});

test('identifies positive number values', () => {
  expect(isPositiveNumber(1)).toBe(true);
  expect(isPositiveNumber(2 ** 53)).toBe(true);
  expect(isPositiveNumber(Infinity)).toBe(true);

  expect(isPositiveNumber(0)).toBe(false);
  expect(isPositiveNumber(-1)).toBe(false);
  expect(isPositiveNumber(-(2 ** 53))).toBe(false);
  expect(isPositiveNumber(NaN)).toBe(false);

});

test('identifies integer values', () => {
  expect(isInteger(0)).toBe(true);
  expect(isInteger(1)).toBe(true);
  expect(isInteger(-1)).toBe(true);
  expect(isInteger(2 ** 53 - 1)).toBe(true);
  expect(isInteger(-(2 ** 53 - 1))).toBe(true);

  expect(isInteger(3.14)).toBe(false);
  expect(isInteger(NaN)).toBe(false);
  expect(isInteger(Infinity)).toBe(false);
  expect(isInteger(2 ** 53)).toBe(false);
  expect(isInteger(-(2 ** 53))).toBe(false);

  expect(isInteger('foo')).toBe(false);
  expect(isInteger({})).toBe(false);
  expect(isInteger([])).toBe(false);
  expect(isInteger(null)).toBe(false);
  expect(isInteger(undefined)).toBe(false);
});

test('identifies positive integer values', () => {
  expect(isPositiveInteger(1)).toBe(true);
  expect(isPositiveInteger(2 ** 53 - 1)).toBe(true);

  expect(isPositiveInteger(0)).toBe(false);
  expect(isPositiveInteger(-1)).toBe(false);
  expect(isPositiveInteger(3.14)).toBe(false);
  expect(isPositiveInteger(2 ** 53)).toBe(false);
  expect(isPositiveInteger(-(2 ** 53 - 1))).toBe(false);
  expect(isPositiveInteger(NaN)).toBe(false);
  expect(isPositiveInteger(Infinity)).toBe(false);
});
