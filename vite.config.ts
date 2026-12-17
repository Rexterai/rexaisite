import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // This project is published as a GitHub Pages project site.
  base: '/rexaisite/',
  plugins: [react()],
  build: {
    target: 'esnext',
  },
});
