import type { NonEmptyString, Whitespace } from '@/types';

export const isString = (value: unknown): value is string => typeof value === 'string';

export const isWhitespaceString = (value: unknown): value is Whitespace =>
  isString(value) && /^\s+$/.test(value);

export const isEmptyString = (value: unknown): value is '' => isString(value) && value.length === 0;

export const isBlankString = (value: unknown): value is '' | Whitespace =>
  isEmptyString(value) || isWhitespaceString(value);

export const isNonEmptyString = (value: unknown): value is NonEmptyString =>
  isString(value) && value.length > 0;

export const isNonBlankString = (value: unknown): value is NonEmptyString =>
  isString(value) && !isBlankString(value);
