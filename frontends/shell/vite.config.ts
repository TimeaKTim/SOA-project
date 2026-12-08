import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// In dev, API, sockets and remote micro-frontends come from the running stack (nginx on :8080).
const stack = 'http://localhost:8080';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': stack,
      '/mfe': stack,
      '/socket.io': { target: stack, ws: true },
    },
  },
});
