import type { ElementType } from 'react';
import type { PolymorphicComponentType, PolymorphicRenderFunction } from '@/types';

/**
 * Factory function that returns a polymorphic component.
 *
 * If you want to expose `as` as a prop of your component,
 * use this `Polymorphic` factory function and related hooks.
 */
export const Polymorphic = <
  XP extends object = {},
  DefaultAs extends ElementType = ElementType,
  RefAs extends ElementType = DefaultAs,
>(
  render: PolymorphicRenderFunction<XP, DefaultAs, RefAs>,
  displayName?: string,
): PolymorphicComponentType<XP, DefaultAs, RefAs> => {
  const PolyComponent = render;

  PolyComponent.displayName =
    displayName ?? render.displayName ?? 'PolymorphicComponent';
  return PolyComponent;
};
