import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  define: {
    'process.env.NODE_ENV': '"production"',
    'process.env': '{}',
    'process': '{}'
  },
  build: {
    lib: {
      entry: './DynamicCheckout.jsx',
      name: 'MamaTegaDynamicCheckout',
      fileName: 'dynamic-checkout-widget',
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
    outDir: 'dynamic-checkout-widget',
    emptyOutDir: true,
  },
}); 


