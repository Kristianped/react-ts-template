import { type ComponentPropsWithoutRef, type ElementType, useRef } from 'react';

import { isFalsy, isString } from './is';

type PolymorphReturn = {
  as: ElementType;
  href?: string;
} & ComponentPropsWithoutRef<ElementType>;

export const usePolymorphic = <
  T extends ElementType,
  R extends { [key: string]: any },
  D extends ElementType,
>(
  asProp?: T,
  restArg?: R,
  defaultAs?: D
) => {
  const { as, ...rest } = usePolymorphicProps(asProp, restArg, defaultAs);

  return {
    Component: as,
    as,
    rest,
  };
};

export const usePolymorphicProps = <
  T extends ElementType,
  R extends { [key: string]: any },
  D extends ElementType,
>(
  asProp?: T,
  rest?: R,
  defaultAs?: D
): PolymorphReturn => {
  const href = rest?.href;

  if (asProp) {
    if (asProp === 'a') {
      if (isFalsy(href) || !isString(href)) {
        console.error(
          'Polymorphic error',
          'Component received `as="a"`, but did not receive an `href` prop'
        );
      }

      return {
        as: 'a' as ElementType,
        href: isString(href) ? href : undefined,
        ...rest,
      };
    }

    return {
      as: asProp,
      href: href || undefined,
      ...rest,
    };
  }

  if (href && isString(href)) {
    return {
      as: 'a',
      href,
      ...rest,
    };
  }

  return {
    as: defaultAs || 'div',
    ...rest,
  };
};

export const usePolymorphicRef = <T extends ElementType>() =>
  useRef<(T extends keyof HTMLElementTagNameMap ? HTMLElementTagNameMap[T] : unknown) | null>(null);
