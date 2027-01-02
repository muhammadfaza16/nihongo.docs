import react from '@vitejs/plugin-react';
import { defineConfig } from 'vite';

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    rolldownOptions: {
      output: {
        manualChunks(id) {
          if (id.includes('node_modules')) {
            if (id.includes('lucide-react')) return 'vendor-icons';
            return 'vendor-react';
          }
          if (id.includes('kanjiOpenData.json') || id.includes('/src/content/kanji')) {
            return 'data-kanji';
          }
          if (id.includes('/src/content/vocab')) {
            return 'data-vocab';
          }
          if (id.includes('/src/content/overlays/')) {
            return 'data-overlays';
          }
        },
      },
    },
  },
});
