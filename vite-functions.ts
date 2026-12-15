import path from 'node:path';
import { fileURLToPath } from 'node:url';

type Directories = {
  root: string;
  src: string;
  public: string;
  assets: string;
  style: string;
  dist: string;
  test: string;
  coverage: string;
};

const __dirname = path.dirname(fileURLToPath(import.meta.url));
export const rootDir = path.join(__dirname, '.');

export const directories: Directories = {
  root: rootDir,
  src: path.resolve(rootDir, 'src'),
  public: path.resolve(rootDir, 'public'),
  assets: path.resolve(rootDir, 'src/assets'),
  style: path.resolve(rootDir, 'src/assets/style'),
  dist: path.resolve(rootDir, 'dist'),
  test: rootDir,
  coverage: path.resolve(rootDir, '.coverage'),
};

const imageChecker = (name: string): boolean => {
  const extType = name.split('.').at(1) ?? '';
  return /png|jpe?g|svg|gif|tiff|bmp|ico/i.test(extType);
};

const fontChecker = (name: string): boolean => {
  const extType = name.split('.').at(1) ?? '';
  return /woff|woff2/.test(extType);
};

const cssChecker = (name: string): boolean => {
  return name.endsWith('.css');
};

export const assetFilenameFunction = (names: string[]) => {
  if (names) {
    if (names.some(imageChecker)) {
      return 'assets/images/[name]-[hash][extname]';
    }
    if (names.some(fontChecker)) {
      return 'assets/fonts/[name]-[hash][extname]';
    }
    if (names.some(cssChecker)) {
      return 'css/[name]-[hash].css';
    }
  }
  return 'assets/[name]-[hash][extname]';
};
