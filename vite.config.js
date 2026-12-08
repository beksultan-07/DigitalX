import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import { viteSingleFile } from 'vite-plugin-singlefile';


// `npm run build:single` produit un seul fichier HTML autonome (démo hors ligne)
export default defineConfig(({ mode }) => ({
  plugins: [react(), ...(mode === 'single' ? [viteSingleFile()] : [])],
  base: '/DigitalX',
  test: {
    environment: 'jsdom',
  },
}));

