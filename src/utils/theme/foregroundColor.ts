import type { ForegroundColors, ForegroundColor } from '@/types';

const foreground: ForegroundColors = {
  info: 'text-info-content',
  success: 'text-success-content',
  warn: 'text-warn-content',
  error: 'text-error-content',
  primary: 'text-primary-content',
  secondary: 'text-secondary-content',
  accent: 'text-accent-content',
  neutral: 'text-neutral-content',
  inherit: 'text-inherit',
  current: 'text-current',
  transparent: 'text-transparent',
  base: 'text-base-content',
  body: 'text-body',
  heading: 'text-heading',
  link: 'text-link',
  'link-hover': 'text-link-hover',
  1: 'text-fg-1',
  2: 'text-fg-2',
  3: 'text-fg-3',
  4: 'text-fg-4',
  code: 'text-code',
};

export const foregroundColorClass = (key?: ForegroundColor) => foreground[key ?? 'body'];
export const foregroundColorVariable = (key?: ForegroundColor) => {
  const className = foregroundColorClass(key);
  const variableName = className.replace('text', '--color');
  return `var(${variableName})`;
};
