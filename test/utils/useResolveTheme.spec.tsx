import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, expect, test } from 'vitest';

import { resolveDataTheme, useResolveTheme } from '@/utils';

(globalThis as typeof globalThis & { IS_REACT_ACT_ENVIRONMENT?: boolean })
  .IS_REACT_ACT_ENVIRONMENT = true;

let container: HTMLDivElement;
let root: Root;

afterEach(async () => {
  if (root) {
    await act(async () => {
      root.unmount();
    });
  }
  container?.remove();
});

const renderHarness = async (node: React.ReactNode) => {
  container = document.createElement('div');
  document.body.append(container);
  root = createRoot(container);

  await act(async () => {
    root.render(node);
  });
};

test('returns a clone of the base theme when no custom theme is provided', async () => {
  const base = {
    root: 'base',
    nested: { value: 1, kept: true },
  };
  let resolved: typeof base;

  const Harness = () => {
    resolved = useResolveTheme(base);
    return null;
  };

  await renderHarness(<Harness />);

  expect(resolved!).toEqual(base);
  expect(resolved!).not.toBe(base);
  expect(resolved!.nested).not.toBe(base.nested);
});

test('deeply merges custom themes and de-duplicates class strings', async () => {
  const base = {
    root: 'base',
    nested: {
      className: 'foo bar',
      kept: true,
    },
  };
  const custom = {
    root: 'custom',
    nested: {
      className: 'bar baz',
      added: 2,
    },
  };
  let resolved: typeof base;

  const Harness = () => {
    resolved = useResolveTheme(base, custom);
    return null;
  };

  await renderHarness(<Harness />);

  expect(resolved!).toEqual({
    root: 'base custom',
    nested: {
      className: 'foo bar baz',
      kept: true,
      added: 2,
    },
  });
});

test('ignores falsy custom themes', async () => {
  const base = { className: 'base', nested: { value: 1 } };
  let resolved: typeof base;

  const Harness = () => {
    resolved = useResolveTheme(base, null, undefined, false);
    return null;
  };

  await renderHarness(<Harness />);

  expect(resolved).toEqual(base);
  expect(resolved).not.toBe(base);
});

test('preserves the resolved theme across deep-equal rerenders', async () => {
  let resolved: { className: string };

  const Harness = ({ custom }: { custom: { className: string } }) => {
    resolved = useResolveTheme({ className: 'base' }, custom);
    return null;
  };

  await renderHarness(<Harness custom={{ className: 'custom' }} />);
  const initialResult = resolved!;

  await act(async () => {
    root.render(<Harness custom={{ className: 'custom' }} />);
  });
  expect(resolved!).toBe(initialResult);
  expect(resolved!).toBe(initialResult);
});

test('resolveDataTheme returns the last non-blank data theme', () => {
  expect(resolveDataTheme(undefined, 'light', '  ', 'dark')).toBe('dark');
  expect(resolveDataTheme('light', '', '  ')).toBe('light');
});

test('resolveDataTheme returns undefined when no data theme is valid', () => {
  expect(resolveDataTheme()).toBeUndefined();
  expect(resolveDataTheme(undefined, '', '   ')).toBeUndefined();
});
