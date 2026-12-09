import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { site } from '../data/site';
import { articleHref, getArtigos } from '../lib/artigos';

export const GET: APIRoute = async (context) => {
  const artigos = await getArtigos();
  return rss({
    title: `Artigos | ${site.name}`,
    description:
      'Textos da Dra. Marjorie Castro Cordeiro sobre negativas de plano de saúde, home care e medicamentos de alto custo.',
    site: context.site ?? site.url,
    trailingSlash: false,
    items: artigos.map(({ entry }) => ({
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.updatedDate ?? entry.data.pubDate,
      link: articleHref(entry.id),
    })),
    customData: '<language>pt-BR</language>',
  });
};
