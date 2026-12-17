import { act } from 'react';
import { createRoot, type Root } from 'react-dom/client';
import { afterEach, expect, test } from 'vitest';

import { useDeepCompareMemo } from '@/utils';

(
  globalThis as typeof globalThis & {
    IS_REACT_ACT_ENVIRONMENT?: boolean;
  }
).IS_REACT_ACT_ENVIRONMENT = true;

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

test('returns the initial factory result and caches it across deep-equal dependencies', async () => {
  let factoryCalls = 0;
  let current: { value: number };

  const Harness = ({ dependency }: { dependency: { nested: { value: number } } }) => {
    current = useDeepCompareMemo(() => {
      factoryCalls++;
      return { value: dependency.nested.value };
    }, [dependency]);

    return <output>{current.value}</output>;
  };

  await renderHarness(<Harness dependency={{ nested: { value: 1 } }} />);
  const initialResult = current!;
  const initialFactoryCalls = factoryCalls;

  await act(async () => {
    root.render(<Harness dependency={{ nested: { value: 1 } }} />);
  });

  expect(current!).toBe(initialResult);
  expect(factoryCalls).toBe(initialFactoryCalls);
  expect(container.textContent).toBe('1');
});

test('recomputes when nested dependencies change', async () => {
  let factoryCalls = 0;
  let current: { value: number };

  const Harness = ({ dependency }: { dependency: { nested: { value: number } } }) => {
    current = useDeepCompareMemo(() => {
      factoryCalls++;
      return { value: dependency.nested.value };
    }, [dependency]);

    return <output>{current.value}</output>;
  };

  await renderHarness(<Harness dependency={{ nested: { value: 1 } }} />);
  const initialResult = current!;
  const initialFactoryCalls = factoryCalls;

  await act(async () => {
    root.render(<Harness dependency={{ nested: { value: 2 } }} />);
  });

  expect(current!).not.toBe(initialResult);
  expect(current!.value).toBe(2);
  expect(factoryCalls).toBeGreaterThan(initialFactoryCalls);
  expect(container.textContent).toBe('2');
});

test('uses primitive dependency changes to recompute', async () => {
  let factoryCalls = 0;
  let current: number;

  const Harness = ({ dependency }: { dependency: number }) => {
    current = useDeepCompareMemo(() => {
      factoryCalls++;
      return dependency * 2;
    }, [dependency]);

    return <output>{current}</output>;
  };

  await renderHarness(<Harness dependency={2} />);
  const initialResult = current!;
  const initialFactoryCalls = factoryCalls;

  await act(async () => {
    root.render(<Harness dependency={3} />);
  });

  expect(current!).toBe(6);
  expect(current!).not.toBe(initialResult);
  expect(factoryCalls).toBeGreaterThan(initialFactoryCalls);
  expect(container.textContent).toBe('6');
});
