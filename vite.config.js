import { defineConfig } from 'vite';

export default defineConfig({
  base: './', // rutas relativas: funciona en GitHub Pages (/portafolio-servicios/)
  server: { port: 3000, open: true },
  build: { outDir: 'dist', rollupOptions: { input: { main: 'index.html', cv: 'cv.html' } } }
});
