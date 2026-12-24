import { getCollection } from 'astro:content';
import news from '../data/news.json';

export async function getPapers() {
  const all = await getCollection('papers', (p) => import.meta.env.DEV || !p.data.draft);
  for (const key of ['title', 'path']) {
    const seen = new Map();
    for (const p of all) {
      const v = p.data[key].toLowerCase();
      if (seen.has(v)) throw new Error(`Two papers share the same ${key}: "${p.id}" and "${seen.get(v)}".`);
      seen.set(v, p.id);
    }
  }
  // Newest first. Within a year, arXiv numbers (year, month, count) give the order, and papers without one come last.
  const id = (p) => Number(p.data.arxiv ?? 0);
  return all.sort((a, b) => b.data.year - a.data.year || id(b) - id(a) || a.data.title.localeCompare(b.data.title));
}

export async function getPosts() {
  const all = await getCollection('posts', (p) => import.meta.env.DEV || !p.data.draft);
  return all.sort((a, b) => b.data.date - a.data.date);
}

// Dates are "2026-12", or "2026" when the month doesn't matter. Year-only items sort after that year's months.
export async function getNews() {
  for (const n of news) {
    if (!/^\d{4}(-(0[1-9]|1[0-2]))?$/.test(n.date) || !n.text) throw new Error(`news.json: check the date and text of ${JSON.stringify(n)}`);
  }
  const posts = (await getPosts()).map((p) => ({
    date: p.data.date.toISOString().slice(0, 7), text: `New post: ${p.data.title}`, link: `/writing/${p.id}/`,
  }));
  return [...posts, ...news].sort((a, b) => key(b) - key(a));
}

const key = ({ date }) => Number(date.slice(0, 4)) * 100 + Number(date.slice(5) || 0);

export function newsDate(date) {
  const [y, m] = date.split('-');
  return m ? new Date(Date.UTC(y, m - 1)).toLocaleDateString('en-US', { month: 'short', year: 'numeric', timeZone: 'UTC' }) : y;
}

export const arxivUrl = (id) => `https://arxiv.org/abs/${id}`;

export function bibtex({ data: p }) {
  const last = p.authors[0].split(' ').pop().toLowerCase().replace(/[^a-z]/g, '');
  const word = p.title.toLowerCase().match(/[a-z]{4,}/)[0];
  const [type, where] = {
    Report: ['techreport', 'institution'],
    Preprint: ['misc', 'howpublished'],
  }[p.kind] ?? ['inproceedings', 'booktitle'];
  const esc = (s) => s.replace(/&/g, '\\&');
  const rows = [
    ['title', `{${esc(p.title)}}`],
    ['author', p.authors.join(' and ')],
    [where, esc(p.venue)],
    ['year', p.year],
    ...(p.link || p.arxiv ? [['url', p.link ?? arxivUrl(p.arxiv)]] : []),
  ];
  return `@${type}{${last}${p.year}${word},\n${rows.map(([k, v]) => `  ${k} = {${v}}`).join(',\n')}\n}`;
}
