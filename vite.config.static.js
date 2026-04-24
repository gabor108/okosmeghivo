import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import tsconfigPaths from 'vite-tsconfig-paths'
import tailwindcss from '@tailwindcss/vite'

export default defineConfig({
  base: '/',
  plugins: [
    react(),
    tsconfigPaths(),
    tailwindcss(),
  ],
  build: {
    outDir: 'dist-static',
    emptyOutDir: true,
  },
  cacheDir: '/Users/gabor108/Developer/vegleges-reka-tibi-copy-2/node_modules/.vite_cache',
})
