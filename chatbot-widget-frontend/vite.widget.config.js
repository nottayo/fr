import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import path from 'path';
export default defineConfig({
  plugins: [
    react({
      jsxRuntime: 'classic', // Force classic runtime for React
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
      // Make sure to externalize deps that shouldn't be bundled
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
    jsx: 'react', // Force classic runtime for UMD compatibility
  },
});




