import { deepmerge } from 'deepmerge-ts';
import type { CSSProperties } from 'react';

import { isBlankString, isNullOrUndefined } from '../is';

type NullableString = string | null | undefined;

export const resolveStyle = (
  style: CSSProperties | undefined,
  input: Record<string, NullableString>
) => {
  const css = {} as Record<string, string>;

  for (const [key, value] of Object.entries(input)) {
    if (isBlankString(key)) continue;
    if (isNullOrUndefined(value)) continue;
    if (isBlankString(value)) continue;

    css[key] = value;
  }
  if (Object.keys(css).length === 0) return style;

  return deepmerge(css, style) as CSSProperties;
};
