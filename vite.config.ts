import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    proxy: {
      '/deal': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
      '/calculator': {
        target: 'http://localhost:8000',
        changeOrigin: true,
      },
    },
  },
});