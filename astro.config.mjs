import { readFileSync } from 'node:fs';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';

// Fecha real de cada ruta y guía, para que Google sepa qué ha cambiado
function fechaDe(url) {
  const [, tipo, id] = new URL(url).pathname.split('/');
  if (!id || !['rutas', 'guias'].includes(tipo)) return;
  const md = readFileSync(`./src/content/${tipo}/${id}.md`, 'utf8');
  return (md.match(/^actualizado: (\S+)/m) ?? md.match(/^fecha: (\S+)/m))?.[1];
}

export default defineConfig({
  site: 'https://buenaventuras.es',
  // CSS siempre en archivos propios: permite una CSP sin 'unsafe-inline'
  build: { inlineStylesheets: 'never' },
  vite: { build: { assetsInlineLimit: 0 } },
  trailingSlash: 'always',
  integrations: [
    sitemap({
      filter: (p) => !/(aviso-legal|privacidad)/.test(p),
      serialize: (item) => ({ ...item, lastmod: fechaDe(item.url) }),
    }),
  ],
});
