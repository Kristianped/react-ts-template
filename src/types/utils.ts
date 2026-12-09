export type NonEmptyString = string & { 0: string };
export type Whitespace = ' ';
export type Falsy = false | 0 | 0n | '' | null | undefined;
export type PositiveNumber = number & { __positive: true };
export type Integer = number & { __brand: 'integer' };
export type PositiveInteger = Integer & { __positive: true };
export type NoneEmptyArray<T> = [T, ...T[]];

/**
 * Represents a predicate (boolean-valued function) of one argument.
 *
 * @template [T = unknown] the type of the input to the predicate
 * @param {T} value the input argument
 * @return `true` if the input argument matches the predicate, `false` otherwise
 */
export type PredicateFunction<T = unknown> = (value: T) => boolean;

/**
 * Returns a recursive partial of a given type.
 */
export type DeepPartial<T> = {
  [K in keyof T]?: T[K] extends object ? DeepPartial<T[K]> : T[K];
};

/**
 * Constructs a type consisting of all properties of type `T`,
 * with a subset set of properties `K` marked required.
 */
export type PartialRequired<T, K extends keyof T> = Required<Pick<T, K>> & Omit<T, K>;

/**
 * Constructs a type consisting of all properties of type `T`,
 * with a subset set of properties `K` marked optional.
 */
export type Optional<T, K extends keyof T> = Partial<Pick<T, K>> & Omit<T, K>;

export type Without<T, U> = { [P in Exclude<keyof T, keyof U>]?: never };
export type XOR<T, U> = (T | U) extends object ? (Without<T, U> & U) | (Without<U, T> & T) : T | U;
