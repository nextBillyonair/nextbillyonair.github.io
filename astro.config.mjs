import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

export default defineConfig({
  site: 'https://nextbillyonair.github.io',
  integrations: [mdx(), sitemap({ filter: (p) => !/\/patents\/.+|cv-json/.test(p) })],
  redirects: { '/cv-json': '/cv/', '/about': '/' },
});
