import type { Breakpoint } from '@/types/theme.ts';

type Contra<T> = T extends any ? (arg: T) => void : never;
type InferContra<T> = [T] extends [(arg: infer I) => void] ? I : never;
type PickOne<T> = InferContra<InferContra<Contra<Contra<T>>>>;

/**
 * Convert a union type to tuple/array type
 *
 * <pre><code>
 *   type union = 'a' | 'b' | 'c' | 'd';
 *   type array = Union2Tuple<union>;  // [ 'a', 'b', 'c', 'd' ]
 *
 *   type union = 'auto' | 1 | 2 | 3 | 4;
 *   type array = Union2Tuple<union>;  // [ 'auto', 1, 2, 3, 4 ]
 * </code></pre>
 */
export type Union2Tuple<T> =
  PickOne<T> extends infer U // assign PickOne<T> to U
    ? Exclude<T, U> extends never // T and U are the same
      ? [T]
      : [...Union2Tuple<Exclude<T, U>>, U] // recursion
    : never;

type Key = string | number;

/**
 * Transform a value by adding a prefix to it. If the value is 'none' or '' then the transformed
 * value will be '', else the transformed value will be `${PRE}${DIVIDER}${K}`
 *
 * @template K the value to transform
 * @template PRE the prefix to add
 * @template DIVIDER the divider between the prefix and value; default set as '-'
 *
 * <pre><code>
 *   TransformValue<'bar', 'foo'>;       // 'foo-bar'
 *   TransformValue<'none', 'foo'>;      // ''
 *   TransformValue<'', 'foo'>;          // ''
 *   TransformValue<'bar', 'foo', '+'>;  // 'foo+bar'
 * </code></pre>
 */
export type TransformValue<
  K extends Key,
  PRE extends string,
  DIVIDER extends string = '-',
> = K extends 'none' | '' ? '' : `${PRE}${DIVIDER}${K}`;

/**
 * Transform an array of keys to an object where the object's keys will be the values in the
 * array, while the object's values will be the key with the added prefix
 *
 * @template T the array to transform
 * @template PRE the prefix to add
 * @template DIVIDER the divider between the prefix and value; default set as '-'
 *
 * <pre><code>
 *   const array = [ 'none', 'foo', 'bar' ] as const;
 *
 *   TransformArray<typeof array, 'foo'>;       // { none: ''; foo: 'foo-foo'; bar: 'foo-bar'; }
 *   TransformArray<typeof array, 'foo', '+'>;  // { none: ''; foo: 'foo+foo'; bar: 'foo+bar'; }
 *
 * </code></pre>
 */
export type TransformArray<
  T extends Key[] | readonly Key[],
  PRE extends string,
  DIVIDER extends string = '-',
> = {
  [K in T[number]]: TransformValue<K, PRE, DIVIDER>;
};

/**
 * Transform a record of key-value pairs to an object with added prefix to its values
 *
 * @template T the record to transform
 * @template PRE the prefix to add
 * @template DIVIDER the divider between the prefix and value; default set as '-'
 *
 * <pre><code>
 *   type record = { none: ''; foo: 'bar'; bar: 'foo'; };
 *   TransformRecord<record, 'foo'>;       // { none: ''; foo: 'foo-bar'; bar: 'foo-foo'; }
 *   TransformRecord<record, 'foo', '+'>;  // { none: ''; foo: 'foo+bar'; bar: 'foo+foo'; }
 * </code></pre>
 */
export type TransformRecord<
  T extends Record<Key, string>,
  PRE extends string,
  DIVIDER extends string = '-',
> = {
  [K in keyof T]: TransformValue<T[K], PRE, DIVIDER>;
};

/**
 * Transform a value by adding a breakpoint to it as a prefix, with a ':' separating them.
 * Calls the type {@link TransformValue}
 *
 * @template B the breakpoint
 * @template K the value
 *
 * <pre><code>
 *   TransformBreakpointValue<'sm', 'foo'>;           // 'sm:foo'
 *   TransformBreakpointValue<'sm', 'none'>;          // ''
 *   TransformBreakpointValue<'sm', ''>;              // ''
 *   TransformBreakpointValue<'3xl', 'foo-bar'>;      // '3xl:foo-bar'
 * </code></pre>
 */
export type TransformBreakpointValue<B extends Breakpoint, K extends Key> = TransformValue<
  K,
  B,
  ':'
>;

/**
 * Transform an array of keys to an object where the object's keys will be the values in the
 * array, while the object's values will be the key with breakpoint added to its prefix
 *
 * @template B the breakpoint
 * @template T the array to transform
 *
 * <pre><code>
 *   const array = [ 'none', 'foo', 'bar' ] as const;
 *   TransformBreakpointArray<'lg', typeof array>;  // { none: '', foo: 'lg:foo', bar: 'lg:bar' }
 * </code></pre>
 */
export type TransformBreakpointArray<B extends Breakpoint, T extends Key[] | readonly Key[]> = {
  [K in T[number]]: TransformBreakpointValue<B, K>;
};

/**
 * Transform a record of key-value pairs to an object with added breakpoint to its values
 *
 * @template B the breakpoint
 * @template T the record to transform
 *
 * <pre><code>
 *   type record = { none: ''; foo: 'bar'; bar: 'foo'; };
 *   TransformBreakpointRecord<'md', record>;  // { none: ''; foo: 'md:bar'; bar: 'md:foo'; }
 *
 * </code></pre>
 */
export type TransformBreakpointRecord<B extends Breakpoint, T extends Record<Key, string>> = {
  [K in keyof T]: TransformBreakpointValue<B, T[K]>;
};

/**
 * Transform an array of keys to an object where the object's keys will be the values in the
 * array, while the object's values will be the key with breakpoint added to its prefix.
 * The new objects will be grouped together with the breakpoint as its key.
 *
 * @template T the array to transform
 *
 * <pre><code>
 *   const array = [ 'none', 'foo', 'bar' ] as const;
 *
 *   {
 *     sm: { none: ''; foo: 'sm:foo'; bar: 'sm:bar' }
 *     md: { none: ''; foo: 'md:foo'; bar: 'md:bar'; }
 *     lg: { none: ''; foo: 'lg:foo'; bar: 'lg:bar'; }
 *     xl: { none: ''; foo: 'xl:foo'; bar: 'xl:bar'; }
 *     '2xl:' { none: ''; foo: '2xl:foo'; bar: '2xl:bar'; }
 *     '3xl': { none: ''; foo: '3xl:foo'; bar: '3xl:bar'; }
 *   }
 *   TransformArrayWithBreakpoints<typeof array>;
 * </code></pre>
 */
export type TransformArrayWithBreakpoints<T extends Key[] | readonly Key[]> = {
  [B in Breakpoint]: TransformBreakpointArray<B, T>;
};

/**
 * Transform a record of key-value pairs to an object with added breakpoint to its values,
 * and grouping every new object together with the breakpoint as its key.
 *
 * @template T the record to transform
 *
 * <pre><code>
 *   type record = { none: ''; foo: 'bar'; bar: 'foo'; };
 *
 *   {
 *     sm: { none: ''; foo: 'sm:bar'; bar: 'sm:foo' }
 *     md: { none: ''; foo: 'md:bar'; bar: 'md:foo'; }
 *     lg: { none: ''; foo: 'lg:bar'; bar: 'lg:foo'; }
 *     xl: { none: ''; foo: 'xl:bar'; bar: 'xl:foo'; }
 *     '2xl:' { none: ''; foo: '2xl:bar'; bar: '2xl:foo'; }
 *     '3xl': { none: ''; foo: '3xl:bar'; bar: '3xl:foo'; }
 *   }
 *   TransformRecordWithBreakpoints<record>;
 *
 * </code></pre>
 */
export type TransformRecordWithBreakpoints<T extends Record<Key, string>> = {
  [B in Breakpoint]: TransformBreakpointRecord<B, T>;
};

/**
 * Transforms a key into an object where the object's keys will be every breakpoint, and
 * the object's values will be the provided key with added breakpoint to its prefix
 *
 * @template T the key to transform
 *
 * <pre><code>
 *
 *   {
 *     sm: 'sm:foo',
 *     md: 'md:foo',
 *     lg: 'lg:foo',
 *     xl: 'xl:foo',
 *     '2xl': '2xl:foo',
 *     '3xl': '3xl:foo',
 *   }
 *   TransformKeyWithBreakpoints<'foo'>;
 *
 *   {
 *     sm: '',
 *     md: '',
 *     lg: '',
 *     xl: '',
 *     '2xl': '',
 *     '3xl': '',
 *   }
 *   TransformKeyWithBreakpoints<'none'>;
 * </code></pre>
 */
export type TransformKeyWithBreakpoints<T extends Key> = {
  [B in Breakpoint]: TransformBreakpointValue<B, T>;
};
