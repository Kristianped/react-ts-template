import type {
  ContainerType,
  GridTheme,
} from './types.ts';

export const containerType: ContainerType = {
  default: 'container',
  fluid: 'container-fluid',
  xs: 'xs:container',
  sm: 'sm:container',
  md: 'md:container',
  lg: 'lg:container',
  xl: 'xl:container',
  '2xl': '2xl:container',
  '3xl': '3xl:container'
};

export const gridTheme: GridTheme = {
  container: '',
  row: 'row',
  column: ''
};
