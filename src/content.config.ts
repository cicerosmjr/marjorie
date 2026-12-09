import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const faqRef = z.object({ id: z.string().min(1) }).strict();
const faqNew = z
  .object({
    question: z.string().min(1),
    answer: z.string().min(1),
  })
  .strict();

const artigos = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/artigos' }),
  schema: z.object({
    title: z.string().min(1),
    description: z.string().min(1).max(160),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    about: z.array(z.string().min(1)).min(1),
    faq: z.array(z.union([faqRef, faqNew])).min(1),
  }),
});

export const collections = { artigos };
