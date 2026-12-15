import type {
  BREAKPOINTS,
  DEFAULT_THEMES,
  JUSTIFY_CONTENT,
  ALIGN_ITEMS,
  ALIGN_SELF,
  BORDER_COLOR,
  BACKGROUND_COLOR,
  FOREGROUND_COLOR,
} from '@/constants.ts';

import type { TransformArray } from './transform.ts';

export type DataTheme = (typeof DEFAULT_THEMES)[number];

export type Breakpoint = (typeof BREAKPOINTS)[number];
export type BreakpointProps = { breakpoint?: Breakpoint };
export type BreakpointTheme<T> = {
  [B in Breakpoint]?: T;
};

export type StyleState = {
  on: string;
  off: string;
};

export type JustifyContentType = (typeof JUSTIFY_CONTENT)[number];
export type JustifyContent = TransformArray<typeof JUSTIFY_CONTENT, 'justify'>;

export type AlignSelfType = (typeof ALIGN_SELF)[number];
export type AlignSelf = TransformArray<typeof ALIGN_SELF, 'self'>;

export type AlignItemsType = (typeof ALIGN_ITEMS)[number];
export type AlignItems = TransformArray<typeof ALIGN_ITEMS, 'items'>;

export type BackgroundColor = (typeof BACKGROUND_COLOR)[number];
export type BackgroundColors = {
  [K in BackgroundColor]: string;
};

export type ForegroundColor = (typeof FOREGROUND_COLOR)[number];
export type ForegroundColors = {
  [K in ForegroundColor]: string;
};

export type BorderColor = (typeof BORDER_COLOR)[number];
export type BorderColors = {
  [K in BorderColor]: string;
};
