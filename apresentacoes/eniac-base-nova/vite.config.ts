import { defineConfig } from 'vite';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  base: './',
  plugins: [tailwindcss()],
  build: { target: 'es2022', rollupOptions: { input: ['index.html', 'eniac-12min.html', 'roteiro-oral.html', 'elevate.html'] } },
});
