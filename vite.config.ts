import { defineConfig } from 'vite';

const buildStamp = `v71.2-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}`;

export default defineConfig({
  base: './',
  define: {
    __APP_BUILD_VERSION__: JSON.stringify(buildStamp)
  },
  build: {
    target: 'es2020',
    outDir: 'dist',
    sourcemap: false,
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('/src/data/vocab')) return 'skill-vocab';
          if (id.includes('/src/data/grammar')) return 'skill-grammar';
          if (id.includes('/src/data/reading')) return 'skill-reading';
          if (id.includes('/src/data/listening')) return 'skill-listening';
          if (id.includes('/src/data/writing')) return 'skill-writing';
          if (id.includes('/src/data/speaking')) return 'skill-speaking';
          if (id.includes('/src/core/')) return 'core-engine';
        }
      }
    }
  }
});
