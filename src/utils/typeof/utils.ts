export const nameOf = (value: unknown) => Object.prototype.toString.call(value);

export const constructorName = (value: unknown): string | null => {
  try {
    const ctor = (value as any)?.constructor;
    return typeof ctor === 'function' && ctor.name ? ctor.name : null;
  } catch {
    return null;
  }
};

export const isDate = (value: unknown) => {
  if (value instanceof Date) return true;

  return !!(
    value &&
    typeof (value as any).toDateString === 'function' &&
    typeof (value as any).getDate === 'function' &&
    typeof (value as any).setDate === 'function'
  );
};

export const isError = (value: unknown) => {
  if (value instanceof Error) return true;

  return !!(
    value &&
    typeof (value as any).message === 'string' &&
    (value as any).constructor &&
    typeof (value as any).constructor.stackTraceLimit === 'number'
  );
};

export const isRegexp = (value: unknown) => {
  if (value instanceof RegExp) return true;

  return !!(
    value &&
    typeof (value as any).flags === 'string' &&
    typeof (value as any).ignoreCase === 'boolean' &&
    typeof (value as any).multiline === 'boolean' &&
    typeof (value as any).global === 'boolean'
  );
};

export const isAsyncFunction = (value: unknown) => constructorName(value) === 'AsyncFunction';

export const isGeneratorFunction = (value: unknown) =>
  constructorName(value) === 'GeneratorFunction';

export const isAsyncGeneratorFunction = (value: unknown) =>
  constructorName(value) === 'AsyncGeneratorFunction';

export const isGeneratorObject = (value: unknown) =>
  !!(
    value &&
    typeof (value as any).next === 'function' &&
    typeof (value as any).throw === 'function' &&
    typeof (value as any).return === 'function'
  );

export const isAsyncGeneratorObject = (value: unknown) =>
  isGeneratorObject(value) && nameOf(value) === '[object AsyncGenerator]';

export const isIterable = (value: unknown) =>
  !!(value && typeof (value as any)[Symbol.iterator] === 'function');

export const isAsyncIterable = (value: unknown) =>
  !!(value && typeof (value as any)[Symbol.asyncIterator] === 'function');
