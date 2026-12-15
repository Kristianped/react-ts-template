import { useId } from 'react';

import type { ThemedComponentProps } from '@/types';
import { classNames, resolveProps, useResolveTheme } from '@/utils';

import { PopoverContext } from './PopoverContext.tsx';
import { popoverTheme } from './theme.ts';
import type { PopoverTheme } from './types.ts';

type ContextProps = {
  popoverId?: string;
  anchorName?: string;
  type?: 'click' | 'hover';
  delayStart?: string;
  delayEnd?: string;
};
type Props = ThemedComponentProps<PopoverTheme, 'div', ContextProps>;

export const Popover = (props: Props) => {
  const {
    ref,
    popoverId,
    anchorName,
    type = 'click',
    delayStart = '0s',
    delayEnd = '0s',
    className,
    children,
    ...rest
  } = resolveProps(props);
  const uniqueId = useId();

  const handlePopoverId = (defaultId: string) => {
    const id = popoverId ?? defaultId;
    const name = anchorName ?? id;
    const fullAnchorName = '--' + name.replace(/^-+/, '');

    return { id, fullAnchorName };
  };

  const theme = useResolveTheme(popoverTheme.root, props.theme?.root);
  const dataTheme = props.dataTheme;
  const classes = classNames(theme, className);
  const { id, fullAnchorName } = handlePopoverId(uniqueId);

  return (
    <PopoverContext.Provider
      value={{
        theme: props.theme,
        dataTheme,
        popoverId: id,
        anchorName: fullAnchorName,
        type,
        delayStart,
        delayEnd,
      }}
    >
      <div ref={ref} data-theme={dataTheme} className={classes} {...rest}>
        {children}
      </div>
    </PopoverContext.Provider>
  );
};
