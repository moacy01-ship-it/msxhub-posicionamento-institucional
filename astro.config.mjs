// Configuração do Astro.
// "npm run build"         -> site final para www.msxhub.com.br (pasta dist/)
// "npm run build:previa"  -> versão de prévia com links relativos (pasta dist-previa/)
import { defineConfig } from 'astro/config';

const previa = process.env.PREVIEW === '1';

export default defineConfig({
  site: 'https://www.msxhub.com.br',
  outDir: previa ? './dist-previa' : './dist',
  build: {
    format: previa ? 'file' : 'directory',
    inlineStylesheets: 'always',
  },
});
