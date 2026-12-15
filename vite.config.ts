import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

import { assetFilenameFunction, directories as dir } from './vite-functions.ts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  root: dir.src,
  publicDir: dir.public,
  base: './',
  resolve: {
    alias: {
      '@': dir.src,
      '@assets': dir.assets,
      '@style': dir.style,
    },
  },
  build: {
    outDir: dir.dist,
    emptyOutDir: true,
    minify: 'oxc',
    assetsDir: 'assets',
    rolldownOptions: {
      output: {
        entryFileNames: 'js/[name]-[hash].js',
        chunkFileNames: 'js/chunks/[name]-[hash].js',
        assetFileNames: ({ names }) => assetFilenameFunction(names),
        codeSplitting: {
          groups: [
            {
              name: 'react-vendor',
              test: /node_modules[\\/]react/,
              priority: 20,
            },
            {
              name: 'vendor',
              test: /node_modules/,
              priority: 10,
            },
          ],
        },
      },
    },
  },
});
