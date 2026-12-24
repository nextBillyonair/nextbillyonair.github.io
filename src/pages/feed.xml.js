import rss from '@astrojs/rss';
import { getPapers, getPosts } from '../lib/content.js';
import { me } from '../data/me.js';
export async function GET({ site }) {
  const posts = (await getPosts()).map((p) => ({ title: p.data.title, description: p.data.summary, pubDate: p.data.date, link: `/writing/${p.id}/` }));
  const papers = (await getPapers()).map(({ data: p }) => ({ title: p.title, description: p.summary, link: `/publication/${p.path}/` }));
  return rss({ title: me.name, description: 'Papers and writing by Bill Watson', site, items: [...posts, ...papers] });
}
