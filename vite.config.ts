import { defineConfig, type Plugin } from 'vite';
import { svelte } from '@sveltejs/vite-plugin-svelte';
import { viteSingleFile } from 'vite-plugin-singlefile';

/** Conserva solo woff2 en KaTeX para no duplicar fuentes woff/ttf en el HTML único. */
function soloWoff2Katex(): Plugin {
  return {
    name: 'solo-woff2-katex',
    enforce: 'pre',
    transform(code, id) {
      if (!id.replace(/\\/g, '/').endsWith('katex/dist/katex.min.css')) return null;
      return {
        code: code.replace(/,url\(fonts\/[^)]+\.woff\)\s*format\("woff"\),url\(fonts\/[^)]+\.ttf\)\s*format\("truetype"\)/g, ''),
        map: null,
      };
    },
  };
}

// El libro se publica como un único archivo; herramientas/compilar.ts renombra dist/index.html a dist/libro.html.
export default defineConfig({
  plugins: [soloWoff2Katex(), svelte(), viteSingleFile({ removeViteModuleLoader: true })],
  build: { outDir: 'dist', emptyOutDir: false, assetsInlineLimit: 100_000_000, chunkSizeWarningLimit: 4000 },
  test: { include: ['herramientas/**/*.test.ts', 'src/**/*.test.ts'] },
});
