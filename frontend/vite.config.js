/**
 * File: vite.config.js
 * Purpose: Configures Vite, React and Tailwind CSS for the JavaScript frontend.
 * Used by: npm run dev and npm run build.
 */
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: { port: 5173 },
  build: { sourcemap: true },
});
