/// <reference types="vitest" />

import { defineConfig } from 'vite';
import angular from '@analogjs/vite-plugin-angular';
import tsconfigPaths from 'vite-tsconfig-paths';
import { resolve } from 'path';

export default defineConfig(() => ({
  plugins: [angular({ tsconfig: resolve(__dirname, './tsconfig.spec.json') }), tsconfigPaths()],
  resolve: {
    alias: {
      '@kinetic-ui/core/primitives': resolve(
        __dirname,
        './projects/core/primitives/src/public-api.ts',
      ),
      '@kinetic-ui/core/button': resolve(__dirname, './projects/core/button/src/public-api.ts'),
      '@kinetic-ui/core/card': resolve(__dirname, './projects/core/card/src/public-api.ts'),
      '@kinetic-ui/core/chip': resolve(__dirname, './projects/core/chip/src/public-api.ts'),
      '@kinetic-ui/core/badge': resolve(__dirname, './projects/core/badge/src/public-api.ts'),
      '@kinetic-ui/core/switch': resolve(__dirname, './projects/core/switch/src/public-api.ts'),
      '@kinetic-ui/core/checkbox': resolve(__dirname, './projects/core/checkbox/src/public-api.ts'),
      '@kinetic-ui/core/radio': resolve(__dirname, './projects/core/radio/src/public-api.ts'),
      '@kinetic-ui/core/tokens': resolve(__dirname, './projects/core/tokens/src/public-api.ts'),
      '@kinetic-ui/core': resolve(__dirname, './projects/core/src/public-api.ts'),
    },
  },
  test: {
    globals: true,
    setupFiles: ['projects/core/setup-vitest.ts'],
    environment: 'jsdom',
    include: ['projects/core/**/*.spec.ts'],
  },
}));
