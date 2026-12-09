import type {
  Falsy,
  Integer,
  PositiveInteger,
  PositiveNumber,
} from '@/types';

export const isNull = (value: unknown): value is null => value === null;
export const isUndefined = (value: unknown): value is undefined => value === undefined;
export const isNullOrUndefined = (value: unknown): value is null | undefined =>
  isNull(value) || isUndefined(value);

export const isBoolean = (value: unknown): value is boolean => value === true || value === false;
export const isFalsy = (value: unknown): value is Falsy => !value;
export const isTruthy = <T>(value: T | Falsy): value is T => Boolean(value);

export const isNumber = (value: unknown): value is number => typeof value === 'number';
export const isPositiveNumber = (value: unknown): value is PositiveNumber => isNumber(value) && value > 0;
export const isInteger = (value: unknown): value is Integer => Number.isInteger(value);
export const isPositiveInteger = (value: unknown): value is PositiveInteger => isInteger(value) && value > 0;

