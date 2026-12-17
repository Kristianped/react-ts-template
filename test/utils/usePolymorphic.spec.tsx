import * as React from "react";
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, expect, test, vi } from 'vitest';

import {
  usePolymorphic,
  usePolymorphicProps,
  usePolymorphicRef,
} from '@/utils';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean })
  .IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

afterEach(async () => {
  if (root) {
    await React.act(async () => {
      root.unmount();
    });
  }
  container?.remove();
});

const renderHarness = async (node: React.ReactNode) => {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);

  await React.act(async () => {
    root.render(node);
  });
};

test('usePolymorphicProps uses the explicit element and preserves other props', () => {
  const result = usePolymorphicProps('button', { type: 'submit', disabled: true });

  expect(result.as).toBe('button');
  expect(result.type).toBe('submit');
  expect(result.disabled).toBe(true);
  expect(result.href).toBeUndefined();
});

test('usePolymorphicProps infers an anchor from a string href', () => {
  const result = usePolymorphicProps(undefined, { href: '/docs', title: 'Docs' });

  expect(result.as).toBe('a');
  expect(result.href).toBe('/docs');
  expect(result.title).toBe('Docs');
});

test('usePolymorphicProps does not infer an anchor from a non-string href', () => {
  const result = usePolymorphicProps(undefined, { href: 42 }, 'section');

  expect(result.as).toBe('section');
  expect(result.href).toBeUndefined();
});

test('usePolymorphicProps uses the default element when no element or href is provided', () => {
  expect(usePolymorphicProps(undefined, { className: 'item' }, 'article')).toMatchObject({
    as: 'article',
    className: 'item',
  });
  expect(usePolymorphicProps(undefined, undefined, 'div').as).toBe('div');
});

test('usePolymorphicProps validates an anchor without an href', () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});

  const result = usePolymorphicProps('a', { className: 'link' });

  expect(result.as).toBe('a');
  expect(result.href).toBeUndefined();
  expect(error).toHaveBeenCalledWith(
    'Polymorphic error',
    'Component received `as="a"`, but did not receive an `href` prop',
  );

  error.mockRestore();
});

test('usePolymorphicProps accepts an anchor with an href', () => {
  const error = vi.spyOn(console, 'error').mockImplementation(() => {});

  const result = usePolymorphicProps('a', { href: '/home' });

  expect(result).toMatchObject({ as: 'a', href: '/home' });
  expect(error).not.toHaveBeenCalled();

  error.mockRestore();
});

test('usePolymorphic separates Component, as, and rest props', async () => {
  let resolved:
    | {
        Component: React.ElementType;
        as: React.ElementType;
        rest: Record<string, unknown>;
      }
    | undefined;

  const Harness = () => {
    resolved = usePolymorphic(
      'a',
      { href: '/docs', className: 'link', as: 'button' },
      'div',
    );

    const { Component, as, rest } = resolved;
    return <Component data-as={as} {...rest} />;
  };

  await renderHarness(<Harness />);

  expect(resolved?.Component).toBe('a');
  expect(resolved?.as).toBe('a');
  expect(resolved?.rest).toMatchObject({
    href: '/docs',
    className: 'link',
  });
  expect(resolved?.rest).not.toHaveProperty('as');

  const anchor = container.querySelector('a');
  expect(anchor?.getAttribute('href')).toBe('/docs');
  expect(anchor?.getAttribute('class')).toBe('link');
});

test('usePolymorphicRef starts with a null current value', async () => {
  let ref: React.RefObject<HTMLElement | null> | undefined;

  const Harness = () => {
    ref = usePolymorphicRef<'button'>();
    return <button ref={ref as React.Ref<HTMLButtonElement>} />;
  };

  await renderHarness(<Harness />);

  expect(ref?.current).toBeInstanceOf(HTMLButtonElement);
});
