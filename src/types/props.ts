import type {
  ComponentProps,
  ComponentPropsWithRef,
  ComponentType,
  ElementType,
  ReactElement,
} from 'react';

import type { Breakpoint, DataTheme } from './theme.ts';
import type { DeepPartial, PartialRequired } from './utils.ts';

export type ThemeProps<T> = {
  theme?: DeepPartial<T>;
  dataTheme?: DataTheme;
};

export type ThemedComponentProps<
  Theme,
  T extends ElementType = ElementType,
  XP = {},
> = ThemeProps<Theme> & InheritedProps<T, XP> & XP;

export type ThemedComponentPropsWithoutRef<
  Theme,
  T extends ElementType = ElementType,
  XP = {},
> = Omit<ThemedComponentProps<Theme, T, XP>, 'ref'>;

export type WithoutThemeProps<T> = Omit<T, PropsToOmit<ThemeProps<T>> | Breakpoint>;

/**
 * Create an array of numbers, starting from 0 and up to the provided max.
 *
 * @template N max, excluded
 *
 * <pre><code>
 *   NumberArray<4>  -> [ 0, 1, 3 ]
 *   NumberArray<10> -> [ 0, 1, 2, 3, 4, 5, 6, 7, 8, 9 ]
 * </code></pre>
 */
export type NumberArray<N extends number, Result extends number[] = []> =
  Result['length'] extends N
    /**
     * If length of Result is equal to N, stop recursion and return result
     */
  ? Result
    /**
     * Otherwise, call Enumerate recursively with same N,
     * but with extended Result - add Result.length to current Result.
     *
     * First step:
     * Result is [] -> Enumerate is called with [...[], 0]
     *
     * Second step:
     * Result is [0] -> Enumerate is called with [...[0], 1]
     *
     * Third step:
     * Result is [0, 1] -> Enumerate is called with [...[0, 1], 2]
     *
     * Enumerate is called until Result will meet the length requirement
     */
  : NumberArray<N, [...Result, Result['length']]>;

/**
 * Create a union of numbers, starting from 0 and up to the provided max.
 *
 * @template N max, excluded
 *
 * <pre><code>
 *   NumberUnion<4>  -> 0 | 1 | 2 | 3
 *   NumberArray<10> -> 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9
 * </code></pre>
 */
export type NumberUnion<N extends number, Result extends number[] = []> =
    Result['length'] extends N
    ? Result[number]
    : NumberUnion<N, [...Result, Result['length']]>;

/**
 * Create a range of numbers
 * @template Min The minimum of the range, included
 * @template Max The maximum of the range, excluded
 *
 * <pre><code>
 * // 0 , 1, 2 ... 12
 * type ColumnSize = NumberRange<0, 13>
 *
 * // 1, 2, 3 ... 12
 * type ColumnSize = NumberRange<1, 13>
 *
 * // 2, 3, 4 ... 12
 * type ColumnSize = NumberRange<2, 13>
 * </code></pre>
 */
export type NumberRange<Min extends number, Max extends number> = Exclude<NumberUnion<Max>, NumberUnion<Min>>;

/**
 * Same as {@link NumberRange}, but returns the range as strings instead.
 */
export type StringRange<Min extends number, Max extends number> = `${NumberRange<Min, Max>}`;

/**
 * Union of prop types potentially re-defined in React.ComponentProps
 */
export type PropsToOmit<T> = keyof T;

/**
 * Ensures `href` is required for anchors
 */
export type AnchorProps = Omit<ComponentProps<'a'>, 'href'> & {
  /** `href` is required for Anchor tags */
  href: string;
};

/**
 * Parses the expected inherited Props,
 * and adds restrictions based on the passed in type
 */
export type AllInheritedProps<T extends ElementType> = T extends 'a'
  ? AnchorProps
  : ComponentProps<T>;

/**
 * Extends `{@link ComponentProps<T>}`, but
 * omits any props also included in type `XP`
 */
export type InheritedProps<T extends ElementType, XP = {}> = Omit<
  AllInheritedProps<T>,
  PropsToOmit<XP>
>;

export type NodeUrlLike = {
  auth?: any;
  hash?: any;
  host?: any;
  hostname?: any;
  href?: string | null | undefined;
  pathname?: any;
  protocol?: any;
  search?: any;
  slashes?: any;
  port?: any;
  query?: any;
};

/** Either an anchor tag, or a component that accepts an `href` */
export type AnchorLike =
  | 'a'
  | ComponentType<{
      /**
       * The URL that the hyperlink points to
       */
      href: string;
    }>
  | ComponentType<{
      /**
       * The URL object for the hyperlink
       */
      href: NodeUrlLike;
    }>;

/**
 * Wrapping props in this type ensures that if `href` is defined,
 * the `as` type can only be `AnchorLike`, and all anchor props are accepted
 */
export type AnchorLikeProps<T extends AnchorLike | undefined> = {
  /**
   * The URL that the hyperlink points to or a URL object
   */
  href: string | NodeUrlLike;
  /**
   * The element or component to render as
   */
  as?: T extends undefined ? 'a' : T;
};

/** Anchor props where `href` is required */
export type InferredAnchorProps = {
  /**
   * The URL that the hyperlink points to
   */
  href: string;
  /**
   * The element or component to render as
   */
  as?: 'a';
} & ComponentPropsWithRef<'a'>;

/**
 * Union of {@link AnchorLikeProps} and {@link InheritedProps}
 */
export type InheritedExplicitAnchorLikeProps<T extends AnchorLike> = {
  /**
   * The element or component to render as
   */
  as?: T;
} & Omit<PartialRequired<ComponentPropsWithRef<T>, 'href'>, 'as'>;

/**
 * Extends the default component props (or intrinsic attributes)
 * of the provided `T` type.
 *
 * We also omit any inherited keys that may be overridden by
 * explicit component props
 *
 * e.g.
 * - if `as = "label"`, the component should accept the `htmlFor` attribute)
 * - if `as = { RemixLink }`, the component should accept the `to` prop.
 * ([see Remix docs](https://remix.run/docs/en/main/components/link))
 */
export type InheritedComponentProps<T extends ElementType, XP> = {
  as?: ElementType;
} & Omit<ComponentPropsWithRef<T>, keyof XP | 'as'>;

/**
 * The type of the Ref element based on the `as` prop type
 */
export type PolymorphicRef<T extends ElementType> = ComponentPropsWithRef<T>['ref'] | null;

/**
 *
 * Sets the inferred prop types of an inferred Polymorphic component
 *
 * First, we extend any provided component props (`T`)
 *
 * If the provided `as` prop (`T`) extends the type {@link AnchorLike}
 * then we extend {@link InheritedExplicitAnchorLikeProps}
 *
 * Otherwise, (if `T` is any other type),
 * then we create a Discriminated Union of
 *  - {@link InferredAnchorProps} - which expects `href` to be defined,
 * and sets the component props to the default `a` element props, and
 *  - {@link InheritedComponentProps} - which extends the intrinsic attributes
 * of the provided `as` prop
 *
 */
export type PolymorphicProps<T extends ElementType, XP = {}> = (T extends AnchorLike
  ? InheritedExplicitAnchorLikeProps<T> // if the `as` prop is AnchorLike, return explicit AnchorLike props
  : InferredAnchorProps | InheritedComponentProps<T, XP>) &
  Omit<XP, 'as'>;

/**
 * Add the `ref` prop type to {@link PolymorphicProps}
 */
export type PolymorphicPropsWithRef<
  T extends ElementType,
  XP = {},
  RefAs extends ElementType = T,
> = PolymorphicProps<T, XP> & {
  /** The ref object returned by `React.useRef` */
  ref?: PolymorphicRef<RefAs>;
};

/**
 * An explicit definition of the component render function
 */
export type PolymorphicRenderFunction<
  XP = {},
  DefaultAs extends ElementType = ElementType,
  RefAs extends ElementType = DefaultAs,
> = {
  <T extends ElementType = DefaultAs, E extends ElementType = RefAs>(
    props: PolymorphicPropsWithRef<T, XP, E>
  ): ReactElement | null;
  displayName?: string;
};

/**
 * An explicit definition of the component type
 */
export type PolymorphicComponentType<
  XP = {},
  DefaultAs extends ElementType = ElementType,
  RefAs extends ElementType = DefaultAs,
> = PolymorphicRenderFunction<XP, DefaultAs, RefAs> & {
  // Not in use
  propTypes?: any;
};
