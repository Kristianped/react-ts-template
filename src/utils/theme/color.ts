import type { CSSProperties } from 'react';
import { deepmerge } from 'deepmerge-ts';

import type { BackgroundColor, BorderColor, ForegroundColor, XOR } from '@/types';
import { backgroundColorVariable } from './backgroundColor.ts';
import { borderColorVariable } from './borderColor.ts';
import { foregroundColorVariable } from './foregroundColor.ts';
import { hasKey, isUndefined, isBlankString } from '../is';

type ForegroundInput = {
  color?: ForegroundColor;
};
type BackgroundInput = {
  bg?: BackgroundColor;
};
type BorderInput = {
  border?: BorderColor;
};
type Input = XOR<XOR<ForegroundInput, BackgroundInput>, BorderInput>;
type ColorInput = { name: string; } & Input;

const isForeground = (value: unknown): value is ForegroundInput => hasKey(value, 'color');
const isBackground = (value: unknown): value is BackgroundInput => hasKey(value, 'bg');
const isBorder = (value: unknown): value is BorderInput => hasKey(value, 'border');

export const resolveColorVariables = (style?: CSSProperties, ...input: ColorInput[]) => {
  if (input.length === 0) return style;

  const css = {} as Record<string, string>;

  for (const value of input) {
    if (isBlankString(value.name)) continue;

    if (isForeground(value) && !isUndefined(value.color)) {
      css[value.name] = foregroundColorVariable(value.color);
    }
    if (isBackground(value) && !isUndefined(value.bg)) {
      css[value.name] = backgroundColorVariable(value.bg);
    }
    if (isBorder(value) && !isUndefined(value.border)) {
      css[value.name] = borderColorVariable(value.border);
    }
  }

  if (Object.keys(css).length === 0) return style;

  return deepmerge(css, style) as CSSProperties;
};
