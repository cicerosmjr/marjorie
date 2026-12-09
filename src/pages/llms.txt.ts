import type { APIRoute } from 'astro';
import { llmsTxt } from '../data/schema';
import { getArtigos } from '../lib/artigos';

export const GET: APIRoute = async () => {
  const artigos = await getArtigos();
  const body = llmsTxt(
    artigos.map(({ entry, faqs }) => ({
      id: entry.id,
      title: entry.data.title,
      description: entry.data.description,
      pubDate: entry.data.pubDate,
      updatedDate: entry.data.updatedDate,
      faqs,
    })),
  );
  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
