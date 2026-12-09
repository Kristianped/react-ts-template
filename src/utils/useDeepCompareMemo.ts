import { type DependencyList, useState } from 'react';

import { isEqual } from './isEqual.ts';

export const useDeepCompareMemo = <T>(factory: () => T, dependencies: DependencyList): T=> {
  const [ prevDependencies, setPrevDependencies ] = useState(dependencies);
  const [ resultState, setResultState ] = useState(factory());

  if (!isEqual(dependencies, prevDependencies)) {
    setPrevDependencies(dependencies);
    setResultState(factory());
  }

  return resultState;
};
