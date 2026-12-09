import sitemap from '@astrojs/sitemap';
import { defineConfig } from 'astro/config';
import { articleLastmods } from './src/lib/article-lastmod.mjs';

const lastmods = articleLastmods();

// Site estático para o Cloudflare Pages.
// Build: npm run build. Pasta de saída: dist.
export default defineConfig({
  site: 'https://marjoriecordeiro.adv.br',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
  integrations: [
    sitemap({
      filter: (page) => !page.endsWith('.txt') && !page.endsWith('/rss.xml'),
      serialize(item) {
        const path = new URL(item.url).pathname.replace(/\/$/, '') || '/';
        const lastmod = lastmods.get(path);
        if (lastmod) item.lastmod = lastmod;
        return item;
      },
    }),
  ],
});
