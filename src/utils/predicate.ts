import type { PredicateFunction } from '@/types';

export type PredicateLike<T = unknown> = PredicateFunction<T> | Predicate<T>;

/**
 * Represents a predicate (boolean-valued function) of one argument.
 * @template [T = unknown] the type of the input to the predicate
 */
export class Predicate<T = unknown> {
  private static readonly _alwaysTrue: PredicateFunction = () => true;
  private static readonly _alwaysFalse: PredicateFunction = () => false;

  private readonly _condition: PredicateFunction<T>;

  private constructor(condition: PredicateFunction<T>) {
    this._condition = condition;
  }

  /**
   * Evaluates this predicate on the given argument.
   *
   * @param value the input argument
   * @return `true` if the input argument matches the predicate, `false` otherwise
   */
  public test = (value: T): boolean => this._condition(value);

  /**
   * Determines whether every item in an array satisfies this predicate
   *
   * @param value The array to check
   * @return `true` if every item in the array matches, `false` otherwise
   * @see Array.every
   */
  public every = (value: Array<T> | ReadonlyArray<T>) => value.every(this.test);

  /**
   * Determines whether any item in an array satisfies this predicate
   *
   * @param value The array to check
   * @return `true` if any item in the array matches, `false` otherwise
   * @see Array.some
   */
  public some = (value: Array<T> | ReadonlyArray<T>) => value.some(this.test);

  /**
   * Construct a new Predicate from the provided condition
   *
   * @param condition The condition
   * @template [T = unknown] the type of the input to the predicate
   * @return A new predicate if the condition is {@link PredicateFunction},
   * or the provided condition if it is {@link Predicate}
   */
  public static of = <T = unknown>(condition: PredicateLike<T>): Predicate<T> =>
    condition instanceof Predicate ? condition : new Predicate(condition);

  /**
   * Returns a composed predicate that represents a short-circuiting logical
   * AND of this predicate and another.  When evaluating the composed
   * predicate, if this predicate is `false`, then the `other`
   * predicate is not evaluated.
   *
   * @param other a predicate that will be logically-ANDed with this predicate
   * @return a composed predicate that represents the short-circuiting logical
   * AND of this predicate and the `other` predicate
   */
  public and = (other: PredicateLike<T>): Predicate<T> =>
    Predicate.of((x: T) => this.test(x) && Predicate.of(other).test(x));

  /**
   * Returns a composed predicate that represents a short-circuiting logical AND of two predicates.
   * When evaluating the composed predicate, if predicate 'first' is `false`, then the `other`
   * predicate is not evaluated.
   *
   * @template [T = unknown] the type of the input to the predicates
   * @param first the first predicate to evaluate
   * @param other the predicate that will be logically-ANDed with `first`
   * @return a composed predicate that represents the short-circuiting logical
   * AND of two predicates
   */
  public static and = <T = unknown>(
    first: PredicateLike<T>,
    other: PredicateLike<T>
  ): Predicate<T> => Predicate.of(first).and(other);

  /**
   * Returns a composed predicate that represents a short-circuiting logical AND of an array
   * of predicates. When evaluating the composed predicate, if any predicate evaluates
   * to `false`, then no other predicates are tested
   *
   * @template [T = unknown] the type of the input to the predicates
   * @param predicates The array of predicates
   * @return a composed predicate that represents the short-circuiting logical
   * AND of an array of predicates
   */
  public static all = <T = unknown>(...predicates: Array<PredicateLike<T>>): Predicate<T> => {
    if (predicates.length === 0) throw new TypeError('Invalid predicate array');

    const reduced = predicates.reduce(Predicate.and, Predicate._alwaysTrue);
    return Predicate.of(reduced);
  };

  /**
   * Returns a composed predicate that represents a short-circuiting logical
   * OR of this predicate and another.  When evaluating the composed
   * predicate, if this predicate is `true`, then the `other`
   * predicate is not evaluated.
   *
   * @param other a predicate that will be logically-ORed with this predicate
   * @return a composed predicate that represents the short-circuiting logical
   * OR of this predicate and the `other` predicate
   */
  public or = (other: PredicateLike<T>): Predicate<T> =>
    Predicate.of((x: T) => this.test(x) || Predicate.of(other).test(x));

  /**
   * Returns a composed predicate that represents a short-circuiting logical OR of two predicates.
   * When evaluating the composed predicate, if predicate 'first' is `true`, then the `other`
   * predicate is not evaluated.
   *
   * @template [T = unknown] the type of the input to the predicates
   * @param first the first predicate to evaluate
   * @param other the predicate that will be logically-ORed with `first`
   * @return a composed predicate that represents the short-circuiting logical
   * OR of two predicates
   */
  public static or = <T = unknown>(
    first: PredicateLike<T>,
    other: PredicateLike<T>
  ): Predicate<T> => Predicate.of(first).or(other);

  /**
   * Returns a composed predicate that represents a short-circuiting logical OR of an array
   * of predicates. When evaluating the composed predicate, if any predicate evaluates
   * to `true`, then no other predicates are tested
   *
   * @template [T = unknown] the type of the input to the predicates
   * @param predicates The array of predicates
   * @return a composed predicate that represents the short-circuiting logical
   * OR of an array of predicates
   */
  public static any = <T = unknown>(...predicates: Array<PredicateLike<T>>): Predicate<T> => {
    if (predicates.length === 0) throw new TypeError('Invalid predicate array');

    const reduced = predicates.reduce(Predicate.or, Predicate._alwaysFalse);
    return Predicate.of(reduced);
  };

  /**
   * Returns a predicate that represents the logical negation of this predicate
   *
   * @return a predicate that represents the logical negation of this predicate
   */
  public not = (): Predicate<T> => Predicate.of((x: T) => !this.test(x));
}
