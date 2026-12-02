/// <reference types="vitest" />
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';

// `--mode singlefile` produces one self-contained index.html (used for the
// shareable web preview). The normal build is a standard multi-file PWA build.
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'singlefile' ? [viteSingleFile()] : [])],
  build: {
    outDir: mode === 'singlefile' ? 'dist-preview' : 'dist',
    assetsInlineLimit: mode === 'singlefile' ? 100_000_000 : 4096,
  },
  test: { environment: 'node', include: ['src/**/*.test.ts'] },
}));
