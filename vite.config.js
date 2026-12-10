
import { defineConfig } from 'vite';

// ============================================================
// IT ENGINEERING ECOSYSTEM
// Vite Configuration — v1.0.0
// ============================================================

export default defineConfig({
  // Relative paths for GitHub Pages
  base: './',

  // Development server
  server: {
    host: '0.0.0.0',
    port: 5173,
    strictPort: true,
  },

  // Production preview
  preview: {
    host: '0.0.0.0',
    port: 4173,
    strictPort: true,
  },

  // Production build
  build: {
    outDir: 'dist',
    assetsDir: 'assets',
    emptyOutDir: true,
    sourcemap: false,
    minify: true,
    target: 'es2022',
  },
});
