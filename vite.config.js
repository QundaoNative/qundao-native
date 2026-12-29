import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { defineConfig } from 'vite';

const __dirname = fileURLToPath(new URL('.', import.meta.url));

export default defineConfig({
  base: '/',
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    sourcemap: false,
    rollupOptions: {
      input: {
        main: resolve(__dirname, 'index.html'),
        manifesto: resolve(__dirname, 'manifesto/index.html'),
        'field-notes': resolve(__dirname, 'field-notes/index.html'),
        journal: resolve(__dirname, 'journal/index.html'),
        ecosystem: resolve(__dirname, 'ecosystem/index.html'),
        connect: resolve(__dirname, 'connect/index.html'),
      },
    },
  },
});
