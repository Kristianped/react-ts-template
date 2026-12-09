import type { ComponentProps, CSSProperties } from 'react';
import { deepmerge } from 'deepmerge-ts';

import type { ThemedComponentProps } from '@/types';
import { classNames, resolveDataTheme, resolveProps, useResolveTheme } from '@/utils';

import { usePopoverContext } from './PopoverContext.tsx';
import { popoverTheme } from './theme.ts';
import type { PopoverButtonTheme } from './types.ts';

type ButtonProps = {
  title?: string;
};
type Props = ThemedComponentProps<PopoverButtonTheme, 'button', ButtonProps>;

type PopoverBtnProps = ComponentProps<'button'> & {
  anchorName: string;
  delayStart: string;
  delayEnd: string;
  interestfor?: string;
};
const PopoverBtn = ({ anchorName, delayStart, delayEnd, children, style, ...rest }: PopoverBtnProps) => {
  const elementStyle = {
    '--popover-btn-anchor-name': anchorName,
    '--popover-btn-delay-start': delayStart,
    '--popover-btn-delay-end': delayEnd,
  } as CSSProperties;
  const css = deepmerge(elementStyle, style);

  return (
    <button style={css} {...rest}>
      {children}
    </button>
  );
};

export const PopoverButton = (props: Props) => {
  const {
    theme: rootTheme,
    dataTheme: rootDt,
    popoverId,
    anchorName,
    type,
    delayStart,
    delayEnd,
  } = usePopoverContext();
  const { ref, title, className, children, ...rest } = resolveProps(props);

  const theme = useResolveTheme(popoverTheme.button, rootTheme?.button, props.theme);
  const dataTheme = resolveDataTheme(rootDt, props.dataTheme);
  const classes = classNames(theme, className);

  return (
    <PopoverBtn
      ref={ref}
      data-theme={dataTheme}
      anchorName={anchorName}
      delayStart={delayStart}
      delayEnd={delayEnd}
      interestfor={type === 'hover' ? popoverId : undefined}
      popoverTarget={type === 'hover' ? undefined : popoverId}
      title={title}
      aria-label={title}
      className={classes}
      {...rest}
    >
      {children}
    </PopoverBtn>
  );
};
