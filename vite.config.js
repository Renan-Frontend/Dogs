import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import svgr from 'vite-plugin-svgr';

// https://vitejs.dev/config/
export default defineConfig(({ command }) => ({
  // GitHub Pages publica o projeto em /Dogs/. Sem essa base, o fallback
  // de 404 e um novo deploy quebram JS/CSS nas rotas internas.
  base: command === 'build' ? '/Dogs/' : '/',
  plugins: [react(), svgr()],
}));
