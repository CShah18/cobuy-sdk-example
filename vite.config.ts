import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import { resolve } from 'path'

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    lib: {
      entry: resolve(__dirname, 'src/index.tsx'),
      name: 'CoBuy',
      fileName: (format) => `cobuy-sdk.${format}.js`,
      formats: ['es', 'umd', 'iife']
    },
    rollupOptions: {
      // For the standalone script (iife/umd), we want to bundle everything.
      // For 'es' (npm), we might want to externalize react if we expect the user to have it,
      // BUT since we want to support vanilla JS via NPM too, bundling React is safer 
      // unless we provide two different entry points.
      // For now, let's bundle React to ensure it works everywhere out of the box.
      // If size becomes an issue, we can revisit.
      external: [], 
      output: {
        globals: {
          // If we were externalizing react:
          // react: 'React',
          // 'react-dom': 'ReactDOM'
        },
        // Ensure CSS is injected or extracted properly. 
        // Vite in lib mode extracts CSS by default to style.css.
      }
    }
  },
  define: {
    'process.env': {} // Fix for some libs that expect process.env
  }
})
