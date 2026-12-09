import type { ComponentProps } from 'react';

import type { DataTheme } from '@/types';
import { classNames } from '@/utils';

type Props = ComponentProps<'div'> & {
  dataTheme: DataTheme;
};

export const ThemeItem = ({ ref, dataTheme, className, ...rest }: Props) => {
  const classes = classNames(
    'bg-base-100',
    'grid',
    'shrink-0',
    'grid-cols-2',
    'gap-0.5',
    'rounded-md',
    'p-1',
    'shadow-sm',
    className
  );

  return (
    <div ref={ref} className={classes} data-theme={dataTheme} {...rest}>
      <div className='size-1 rounded-full bg-base-content'></div>
      <div className='size-1 rounded-full bg-primary'></div>
      <div className='size-1 rounded-full bg-secondary'></div>
      <div className='size-1 rounded-full bg-accent'></div>
    </div>
  );
};
