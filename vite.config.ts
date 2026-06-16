import { defineConfig } from 'vite';

export default defineConfig({
  root: 'client',
  server: {
    port: 41014,
    strictPort: true,
    proxy: {
      '/api': {
        target: 'http://localhost:42014',
        changeOrigin: true
      }
    }
  }
});
