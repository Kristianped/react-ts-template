import { deepmergeCustom } from 'deepmerge-ts';

import { isString } from './is';

export const deepMergeStrings = deepmergeCustom({
  mergeOthers: (values, utils) => {
    if (values.some((value) => isString(value))) {
      const strings = values.filter((value) => isString(value));
      const stringMap = new Set<string>();
      const uniqueStrings: string[] = [];

      for (const value of strings) {
        // split the string on whitespace
        const parts = [...new Set(value.trim().split(/\s+/))];

        if (parts.length === 0) continue;

        // add only unique strings; not contained in the 'stringMap'
        const uniqueParts = parts.filter((part) => !stringMap.has(part));
        uniqueStrings.push(...uniqueParts);
        parts.forEach((part) => stringMap.add(part));
      }

      return uniqueStrings.join(' ');
    }

    return utils.actions.defaultMerge;
  },
});
