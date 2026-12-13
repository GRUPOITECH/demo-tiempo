import { defineConfig } from 'vite'

export default defineConfig({
  // Ruta base para GitHub Pages: https://grupoitech.github.io/demo-tiempo/
  base: '/demo-tiempo/',
  server: {
    port: 5173,
    open: true
  },
  build: {
    outDir: 'dist',
    sourcemap: true
  }
})
