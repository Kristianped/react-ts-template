import { typeOf } from '../typeof';

export const isFunction = (value: unknown): value is Function => typeOf(value) === 'function';

export const isAsyncFunction = <T = unknown>(
  value: unknown
): value is (...arguments_: any[]) => Promise<T> => typeOf(value) === 'asyncfunction';

export const isGeneratorFunction = (value: unknown) => typeOf(value) === 'generatorfunction';

export const isAsyncGeneratorFunction = (
  value: unknown
): value is (...arguments_: any[]) => Promise<unknown> =>
  typeOf(value) === 'asyncgeneratorfunction';
