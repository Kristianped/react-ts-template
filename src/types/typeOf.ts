/**
 * Possible return values of the `typeOf` function.
 */
export type Type =
  | 'undefined'
  | 'null'
  | 'boolean'
  | 'string'
  | 'number'
  | 'symbol'
  | 'generatorfunction'
  | 'asyncgeneratorfunction'
  | 'asyncfunction'
  | 'function'
  | 'array'
  | 'date'
  | 'error'
  | 'regexp'
  | 'promise'
  | 'map'
  | 'set'
  | 'weakmap'
  | 'weakset'
  | 'generator'
  | 'asyncgenerator'
  | 'mapiterator'
  | 'setiterator'
  | 'stringiterator'
  | 'arrayiterator'
  | 'object'
  | 'iterable'
  | 'asynciterable'
  | (string & {});

/**
 * Returns the corresponding {@link Type} of the given type `T`.
 */
export type TypeOf<T> = T extends undefined
  ? 'undefined'
  : T extends null
    ? 'null'
    : T extends boolean
      ? 'boolean'
      : T extends string
        ? 'string'
        : T extends number
          ? 'number'
          : T extends symbol
            ? 'symbol'
            : T extends (...args: any[]) => AsyncGenerator
              ? 'asyncgeneratorfunction'
              : T extends (...args: any[]) => Generator
                ? 'generatorfunction'
                : T extends (...args: any[]) => Promise<any>
                  ? 'asyncfunction'
                  : T extends (...args: any[]) => any
                    ? 'function'
                    : T extends any[]
                      ? 'array'
                      : T extends Date
                        ? 'date'
                        : T extends RegExp
                          ? 'regexp'
                          : T extends Error
                            ? 'error'
                            : T extends Promise<any>
                              ? 'promise'
                              : T extends Map<any, any>
                                ? 'map'
                                : T extends Set<any>
                                  ? 'set'
                                  : T extends WeakMap<any, any>
                                    ? 'weakmap'
                                    : T extends WeakSet<any>
                                      ? 'weakset'
                                      : T extends AsyncIterableIterator<any>
                                        ? 'asyncgenerator'
                                        : T extends IterableIterator<any>
                                          ? 'generator'
                                          : T extends object
                                            ? 'object'
                                            : Type;
