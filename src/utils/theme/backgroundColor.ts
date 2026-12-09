import type { BackgroundColors, BackgroundColor } from '@/types';

const background: BackgroundColors = {
  info: 'bg-info',
  success: 'bg-success',
  warn: 'bg-warn',
  error: 'bg-error',
  primary: 'bg-primary',
  secondary: 'bg-secondary',
  accent: 'bg-accent',
  neutral: 'bg-neutral',
  inherit: 'bg-inherit',
  current: 'bg-current',
  transparent: 'bg-transparent',
  'base-100': 'bg-base-100',
  'base-200': 'bg-base-200',
  'base-300': 'bg-base-300',
  body: 'bg-bg-body',
  1: 'bg-bg-1',
  2: 'bg-bg-2',
  3: 'bg-bg-3',
  4: 'bg-bg-4',
};

export const backgroundColorClass = (key?: BackgroundColor) => background[key ?? 'body'];
export const backgroundColorVariable = (key?: BackgroundColor) => {
  const className = backgroundColorClass(key);
  const variableName = className.replace('bg', '--color');
  return `var(${variableName})`;
};
