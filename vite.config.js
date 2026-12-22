import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  // Relative paths, so one build works on Vercel (/) and GitHub Pages (/ColorWheel/).
  base: './',
  plugins: [react()],
  server: {
    port: 3000,
  },
});