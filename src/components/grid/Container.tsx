import type { Breakpoint, ThemedComponentProps } from '@/types';
import {
  classNames,
  hasKey,
  isBoolean,
  isBreakpointProps,
  omit,
  resolveProps,
  useResolveTheme,
} from '@/utils';

import { GridContext } from './GridContext.tsx';
import { gridTheme, containerType } from './theme.ts';
import type { GridTheme } from './types.ts';

type NoProps = {};
type FluidProps = { fluid: boolean };
type NonFluidProps = { breakpoint: Breakpoint };
type ContainerProps = NoProps | FluidProps | NonFluidProps;
type Props = ThemedComponentProps<GridTheme, 'div', ContainerProps>;

const resolveContainerClass = (props: Props) => {
  if (hasKey(props, 'fluid') && isBoolean(props.fluid)) {
    return props.fluid ? containerType.fluid : containerType.default;
  } else if (isBreakpointProps(props)) {
    return containerType[props.breakpoint];
  }

  return containerType.default;
};

export const Container = (props: Props) => {
  const { ref, className, children, ...rest } = omit(resolveProps(props), 'fluid', 'breakpoint');
  const theme = useResolveTheme(gridTheme.container, props.theme?.container);
  const dataTheme = props.dataTheme;

  const containerClass = resolveContainerClass(props);
  const classes = classNames(theme, containerClass, className);

  return (
    <GridContext.Provider value={{ theme: props.theme, dataTheme }}>
      <div ref={ref} data-theme={dataTheme} className={classes} {...rest}>
        {children}
      </div>
    </GridContext.Provider>
  );
};
