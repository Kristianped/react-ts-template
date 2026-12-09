import type { BorderColors, BorderColor } from '@/types';

const border: BorderColors = {
  info: 'border-info',
  success: 'border-success',
  warn: 'border-warn',
  error: 'border-error',
  primary: 'border-primary',
  secondary: 'border-secondary',
  accent: 'border-accent',
  neutral: 'border-neutral',
  inherit: 'border-inherit',
  current: 'border-current',
  transparent: 'border-transparent',
  'base-100': 'border-base-100',
  'base-200': 'border-base-200',
  'base-300': 'border-base-300',
  default: 'border-border',
  translucent: 'border-border-translucent',
  body: 'border-border-body',
  bg: 'border-border-bg',
  muted: 'border-border-muted',
  emphasized: 'border-border-emphasized',
};

export const borderColorClass = (key?: BorderColor) => border[key ?? 'transparent'];
export const borderColorVariable = (key?: BorderColor) => {
  const className = borderColorClass(key);
  const variableName = className.replace('border', '--color');
  return `var(${variableName})`;
};
