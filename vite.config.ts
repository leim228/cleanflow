import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base: './' — сборка работает и на своём домене, и в подпапке,
// и при открытии dist/index.html напрямую с диска
export default defineConfig({
  plugins: [react()],
  base: './',
  build: {
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 900,
  },
  server: {
    port: 5173,
    open: true,
    // В dev-режиме проксируем API на CleanFlow-сервер (npm run start, порт 4173).
    proxy: {
      '/api': 'http://localhost:4173',
      '/proofs': 'http://localhost:4173',
    },
  },
  preview: {
    port: 4173,
    open: true,
  },
});
