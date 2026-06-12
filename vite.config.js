import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      // Proxy /chat and /health to local FastAPI during development
      '/chat': 'http://localhost:8000',
      '/health': 'http://localhost:8000',
    },
  },
});
