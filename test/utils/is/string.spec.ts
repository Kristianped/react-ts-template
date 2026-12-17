import { expect, test } from 'vitest';

import {
  isString,
  isWhitespaceString,
  isEmptyString,
  isBlankString,
  isNonEmptyString,
  isNonBlankString
} from '@/utils';

test('identifies string values', () => {
  expect(isString('')).toBe(true);
  expect(isString('foo')).toBe(true);
  expect(isString(String('foo'))).toBe(true);

  expect(isString(0)).toBe(false);
  expect(isString(null)).toBe(false);
  expect(isString(undefined)).toBe(false);
  expect(isString({})).toBe(false);
});

test('identifies whitespace values', () => {
  expect(isWhitespaceString(' ')).toBe(true);
  expect(isWhitespaceString(' \t\n ')).toBe(true);
  expect(isWhitespaceString(String(' '))).toBe(true);

  expect(isWhitespaceString('')).toBe(false);
  expect(isWhitespaceString('foo')).toBe(false);
  expect(isWhitespaceString('  foo  ')).toBe(false);
});

test('identifies empty values', () => {
  expect(isEmptyString('')).toBe(true);
  expect(isEmptyString(String(''))).toBe(true);

  expect(isEmptyString(' ')).toBe(false);
  expect(isEmptyString('foo')).toBe(false);
});

test('identifies blank values', () => {
  expect(isBlankString('')).toBe(true);
  expect(isBlankString(' ')).toBe(true);
  expect(isBlankString(' \t\n ')).toBe(true);
  expect(isBlankString(String(''))).toBe(true);

  expect(isBlankString('foo')).toBe(false);
  expect(isBlankString('  foo  ')).toBe(false);
});

test('identifies non-empty values', () => {
  expect(isNonEmptyString(' ')).toBe(true);
  expect(isNonEmptyString(' \t\n')).toBe(true);
  expect(isNonEmptyString('foo')).toBe(true);
  expect(isNonEmptyString(String('foo'))).toBe(true);

  expect(isNonEmptyString('')).toBe(false);
});

test('identifies non-blank values', () => {
  expect(isNonBlankString('foo')).toBe(true);
  expect(isNonBlankString(String('foo'))).toBe(true);

  expect(isNonBlankString('')).toBe(false);
  expect(isNonBlankString(' ')).toBe(false);
  expect(isNonBlankString(' \t\n')).toBe(false);
});
