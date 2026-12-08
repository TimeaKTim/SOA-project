import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// Builds one self-contained ES module, dist/remoteEntry.js, which registers this
// micro-frontend's custom elements. The shell loads it at runtime.
export default defineConfig({
  plugins: [react()],
  define: { 'process.env.NODE_ENV': JSON.stringify('production') },
  build: {
    lib: { entry: 'src/index.tsx', formats: ['es'], fileName: () => 'remoteEntry.js' },
    outDir: 'dist',
  },
});
