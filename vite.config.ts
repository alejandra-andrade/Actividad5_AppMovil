// vite.config.ts
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/api/xeno': {
        target: 'https://xeno-canto.org',
        changeOrigin: true,
        rewrite: (path) => path.replace(/^\/api\/xeno/, '/api/3/recordings'),
      },
    },
  },
});