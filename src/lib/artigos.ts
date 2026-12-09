import { getCollection, type CollectionEntry } from 'astro:content';
import { faqs } from '../data/faqs';

export type ArticleEntry = CollectionEntry<'artigos'>;

export type ResolvedFaq = {
  id?: string;
  question: string;
  answer: string;
};

export type Article = {
  entry: ArticleEntry;
  faqs: ResolvedFaq[];
};

const byId = new Map(faqs.map((item) => [item.id, item]));
const byQuestion = new Map(faqs.map((item) => [normalizeQuestion(item.question), item]));

export function formatDate(date: Date) {
  return new Intl.DateTimeFormat('pt-BR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
    timeZone: 'America/Fortaleza',
  }).format(date);
}

export function articleHref(id: string) {
  return `/artigos/${id}`;
}

export async function getArtigos(): Promise<Article[]> {
  const entries = await getCollection('artigos');
  assertFaqConsistency(entries);
  return entries
    .slice()
    .sort((a, b) => b.data.pubDate.getTime() - a.data.pubDate.getTime())
    .map((entry) => ({ entry, faqs: resolveArticleFaqs(entry) }));
}

export function resolveArticleFaqs(entry: ArticleEntry): ResolvedFaq[] {
  return entry.data.faq.map((item) => {
    if ('id' in item) {
      const found = byId.get(item.id);
      if (!found) throw new Error(`FAQ "${item.id}" não existe em ${entry.id}.`);
      return { id: found.id, question: found.question, answer: found.answer };
    }
    return { question: item.question, answer: item.answer };
  });
}

function assertFaqConsistency(entries: ArticleEntry[]) {
  const answers = new Map<string, string>();
  for (const item of faqs) remember(answers, item.question, item.answer, 'home');

  for (const entry of entries) {
    const seen = new Set<string>();
    for (const item of entry.data.faq) {
      if ('id' in item) {
        const found = byId.get(item.id);
        if (!found) throw new Error(`FAQ "${item.id}" não existe em ${entry.id}.`);
        const key = normalizeQuestion(found.question);
        if (seen.has(key)) throw new Error(`Pergunta repetida em ${entry.id}: ${found.question}`);
        seen.add(key);
        continue;
      }

      const home = byQuestion.get(normalizeQuestion(item.question));
      if (home) {
        throw new Error(
          `A pergunta "${item.question}" já existe na home. Use o id "${home.id}" em ${entry.id}.`,
        );
      }
      const key = normalizeQuestion(item.question);
      if (seen.has(key)) throw new Error(`Pergunta repetida em ${entry.id}: ${item.question}`);
      seen.add(key);
      remember(answers, item.question, item.answer, entry.id);
    }
  }
}

function remember(answers: Map<string, string>, question: string, answer: string, source: string) {
  const key = normalizeQuestion(question);
  const previous = answers.get(key);
  if (previous !== undefined && previous !== answer) {
    throw new Error(`A pergunta "${question}" tem duas respostas diferentes (${source}).`);
  }
  answers.set(key, answer);
}

function normalizeQuestion(question: string) {
  return question.trim().replace(/\s+/g, ' ').toLowerCase();
}
