import type { CSSProperties } from 'react';
import { deepmerge } from 'deepmerge-ts';

import type { Breakpoint, ThemedComponentProps, NumberRange } from '@/types';
import {
  classNames,
  isBreakpoint,
  isNumber,
  resolveDataTheme,
  resolveProps,
  useResolveTheme,
} from '@/utils';

import { usePopoverContext } from './PopoverContext.tsx';
import { popoverTheme } from './theme.ts';
import type { PopoverContentTheme, PopoverType } from './types.ts';

type Popover = 'auto' | 'hint' | 'manual' | true;
type VerticalPosition =
  | 'block-start'
  | 'center'
  | 'block-end'
  | 'span-block-start'
  | 'span-block-end'
  | 'span-all';
type HorizontalPosition =
  | 'inline-start'
  | 'center'
  | 'inline-end'
  | 'span-inline-start'
  | 'span-inline-end'
  | 'span-all';
type BlurSize = NumberRange<1, 51>;
type Blur = Breakpoint | BlurSize | boolean;
type ContentProps = {
  popover?: Popover;
  blur?: Blur;
  verticalPosition?: VerticalPosition;
  horizontalPosition?: HorizontalPosition;
};
type Props = ThemedComponentProps<PopoverContentTheme, 'div', ContentProps>;

const resolveBlur = (blur: Blur) => {
  if (isBreakpoint(blur)) {
    switch (blur) {
      case 'xs':
        return 'var(--blur-xs)';
      case 'sm':
        return 'var(--blur-sm)';
      case 'md':
        return 'var(--blur-md)';
      case 'lg':
        return 'var(--blur-lg)';
      case 'xl':
        return 'var(--blur-xl)';
      case '2xl':
        return 'var(--blur-2xl)';
      case '3xl':
        return 'var(--blur-3xl)';
    }
  } else if (isNumber(blur)) {
    return `${blur}px`;
  }

  return blur ? 'var(--blur-xs)' : '0';
};
const resolvePopoverType = (popover: Popover, type: PopoverType) => {
  if (typeof popover === 'boolean') {
    return type === 'hover' ? 'hint' : 'auto';
  }
  return popover;
};

export const PopoverContent = (props: Props) => {
  const { theme: rootTheme, dataTheme: rootDt, popoverId, anchorName, type } = usePopoverContext();
  const {
    ref,
    popover = true,
    blur = false,
    verticalPosition = 'block-end',
    horizontalPosition = 'span-all',
    className,
    style,
    children,
    ...rest
  } = resolveProps(props);

  const theme = useResolveTheme(popoverTheme.content, rootTheme?.content, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme, className);

  const elementStyle = {
    '--popover-position-vertical': verticalPosition,
    '--popover-position-horizontal': horizontalPosition,
    '--popover-blur': resolveBlur(blur),
    positionAnchor: anchorName,
  } as CSSProperties;
  const css = deepmerge(elementStyle, style);

  return (
    <div
      ref={ref}
      data-theme={dataTheme}
      id={popoverId}
      popover={resolvePopoverType(popover, type)}
      className={classes}
      style={css}
      {...rest}
    >
      {children}
    </div>
  );
};
