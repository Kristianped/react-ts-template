export const DEFAULT_THEMES = [
  'light',
  'dark',
  'wastedfarm',
  'cupcake',
  'bumblebee',
  'emerald',
  'corporate',
  'synthwave',
  'retro',
  'cyberpunk',
  'valentine',
  'halloween',
  'garden',
  'forest',
  'aqua',
  'lofi',
  'pastel',
  'fantasy',
  'wireframe',
  'black',
  'luxury',
  'dracula',
  'cmyk',
  'autumn',
  'business',
  'acid',
  'lemonade',
  'night',
  'coffee',
  'winter',
  'dim',
  'nord',
  'sunset',
  'caramellatte',
  'abyss',
  'silk',
] as const;

export const BREAKPOINTS = ['xs', 'sm', 'md', 'lg', 'xl', '2xl', '3xl'] as const;

const JUSTIFY = ['none', 'start', 'end', 'end-safe', 'center', 'center-safe', 'stretch'] as const;
export const JUSTIFY_CONTENT = [
  ...JUSTIFY,
  'normal',
  'between',
  'around',
  'evenly',
  'baseline',
] as const;
export const ALIGN_SELF = [...JUSTIFY, 'auto', 'baseline', 'baseline-last'] as const;
export const ALIGN_ITEMS = [...JUSTIFY, 'baseline', 'baseline-last'] as const;

export const COMPONENT_STATUS = ['info', 'success', 'warn', 'error'] as const;
export const BRAND_COLOR = ['primary', 'secondary', 'accent', 'neutral'] as const;
export const BASE_COLOR = ['base-100', 'base-200', 'base-300'] as const;
export const DEFAULT_COLOR = ['inherit', 'current', 'transparent'] as const;

export const BACKGROUND_COLOR = [
  ...COMPONENT_STATUS,
  ...BRAND_COLOR,
  ...BASE_COLOR,
  ...DEFAULT_COLOR,
  'body',
  '1',
  '2',
  '3',
  '4',
] as const;

export const FOREGROUND_COLOR = [
  ...COMPONENT_STATUS,
  ...BRAND_COLOR,
  ...DEFAULT_COLOR,
  'base',
  'body',
  'heading',
  'link',
  'link-hover',
  '1',
  '2',
  '3',
  '4',
  'code',
] as const;

export const BORDER_COLOR = [
  ...COMPONENT_STATUS,
  ...BRAND_COLOR,
  ...BASE_COLOR,
  ...DEFAULT_COLOR,
  'default',
  'translucent',
  'bg',
  'body',
  'muted',
  'emphasized',
] as const;
