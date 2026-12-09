export type PopoverRootTheme = string;
export type PopoverButtonTheme = string;
export type PopoverContentTheme = string;
export type PopoverTitleTheme = string;
export type PopoverBodyTheme = string;
export type PopoverMenuTheme = string;
export type PopoverItemTheme = {
  base: string;
  details: string;
};

export type PopoverTheme = {
  root: PopoverRootTheme;
  button: PopoverButtonTheme;
  content: PopoverContentTheme;
  title: PopoverTitleTheme;
  body: PopoverBodyTheme;
  menu: PopoverMenuTheme;
  item: PopoverItemTheme;
};

export type PopoverType = 'click' | 'hover';
