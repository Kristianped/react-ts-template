import type { CSSProperties } from 'react';

import type { BackgroundColor, BorderColor, ForegroundColor, XOR } from '@/types';

import { hasKey, isUndefined, isBlankString } from '../is';
import { backgroundColorVariable } from './backgroundColor.ts';
import { borderColorVariable } from './borderColor.ts';
import { foregroundColorVariable } from './foregroundColor.ts';
import { resolveStyle } from './resolveStyle.ts';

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
type ColorInput = { name: string } & Input;

const isForeground = (value: unknown): value is ForegroundInput => hasKey(value, 'color');
const isBackground = (value: unknown): value is BackgroundInput => hasKey(value, 'bg');
const isBorder = (value: unknown): value is BorderInput => hasKey(value, 'border');

export const resolveColorVariables = (style: CSSProperties | undefined, ...input: ColorInput[]) => {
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

  return resolveStyle(style, css);
};
