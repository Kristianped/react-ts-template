import { playwright } from '@vitest/browser-playwright';
import { defineConfig, mergeConfig } from 'vitest/config';

import { directories as dir } from './vite-functions.ts';
import viteConfig from './vite.config.ts';

export default mergeConfig(
  viteConfig,
  defineConfig({
    root: dir.root,
    test: {
      watch: false,
      reporters: ['verbose'],
      coverage: {
        enabled: true,
        provider: 'v8',
        reportsDirectory: dir.coverage,
        reporter: ['text-summary', 'json'],
        include: ['src/**'],
        exclude: ['src/index.html', 'src/assets/*'],
      },
      projects: [
        {
          test: {
            name: 'node',
            include: ['test/**/*.spec.ts'],
            logHeapUsage: true,
          },
        },
        {
          test: {
            name: 'browser',
            include: ['test/**/*.spec.tsx'],
            browser: {
              enabled: true,
              provider: playwright(),
              instances: [{ browser: 'chromium' }],
            },
          },
        },
      ],
    },
  })
);
