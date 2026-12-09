import { readdirSync, readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const root = join(dirname(fileURLToPath(import.meta.url)), '../..');

/** Datas de lastmod por caminho, lidas do frontmatter (updatedDate ?? pubDate). */
export function articleLastmods() {
  const dir = join(root, 'src/content/artigos');
  const map = new Map();
  let latest = '';

  for (const file of readdirSync(dir)) {
    if (!file.endsWith('.md')) continue;
    const raw = readFileSync(join(dir, file), 'utf8');
    const frontmatter = raw.match(/^---\r?\n([\s\S]*?)\r?\n---/)?.[1] ?? '';
    const pubDate = readDate(frontmatter, 'pubDate');
    const updatedDate = readDate(frontmatter, 'updatedDate');
    if (!pubDate) continue;
    const iso = new Date(updatedDate || pubDate).toISOString();
    const slug = file.slice(0, -3);
    map.set(`/artigos/${slug}`, iso);
    if (iso > latest) latest = iso;
  }

  if (latest) map.set('/artigos', latest);
  return map;
}

function readDate(frontmatter, key) {
  const match = frontmatter.match(new RegExp(`^${key}:\\s*["']?([^"'\\n]+?)["']?\\s*$`, 'm'));
  return match?.[1]?.trim() || '';
}
