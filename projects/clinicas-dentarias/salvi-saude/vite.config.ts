import path from 'node:path';
import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import { defineConfig } from 'vitest/config';
import { prerender } from './plugins/prerender.ts';
import { seo } from './plugins/seo.ts';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss(), seo(), prerender()],
  resolve: {
    alias: { '@': path.resolve(import.meta.dirname, 'src') },
  },
  build: {
    rolldownOptions: {
      output: {
        // Libraries in a separate long-lived chunk: the browser keeps it cached between deploys.
        codeSplitting: {
          groups: [
            {
              name: 'vendor',
              // [\\/] matches both path separators (Windows and POSIX).
              test: /node_modules[\\/]/,
            },
          ],
        },
      },
    },
  },
  server: { port: 5173 },
  preview: { port: 4173 },
  test: {
    globals: true,
    environment: 'jsdom',
    // Unit/component tests live next to the code; e2e/ is Playwright's (pnpm e2e).
    include: ['src/**/*.test.{ts,tsx}'],
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    coverage: {
      provider: 'v8',
      reporter: ['text-summary', 'html'],
      // 80% gate on logic (see .claude/rules/testing.md). UI is covered by component tests.
      include: ['src/lib/**/*.ts', 'src/hooks/**/*.ts'],
      exclude: ['**/*.test.*', 'src/lib/utils.ts'],
      thresholds: { lines: 80, functions: 80, branches: 75, statements: 80 },
    },
  },
});
