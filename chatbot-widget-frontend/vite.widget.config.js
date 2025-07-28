// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';

export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'classic',
    })
  ],
  build: {
    lib: {
      entry: path.resolve(__dirname, 'src/components/widget-entry.jsx'),
      name: 'MamaTegaChatbot',
      fileName: 'chatbot-widget',
      formats: ['umd'],
    },
    rollupOptions: {
      external: ['react', 'react-dom'],
      output: {
        globals: {
          react: 'React',
          'react-dom': 'ReactDOM',
        },
      },
    },
    outDir: 'public',
    emptyOutDir: false,
    minify: true,
  },
  define: {
    'process.env.NODE_ENV': '"production"',
  },
  esbuild: {
    jsx: 'react',
  },
});