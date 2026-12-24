import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { existsSync } from 'node:fs';

// The build stops with a clear message if an entry breaks one of these rules.
const demo = z
  .string()
  .refine((d) => existsSync(`src/demos/${d}/index.js`), { message: 'No demo with this name in src/demos/' });

const papers = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/papers' }),
  schema: z.object({
    title: z.string(),
    short: z.string().optional(),            // "HiddenTables"
    path: z.string().regex(/^[a-z0-9-]+$/),  // the address: /publication/<path>/
    authors: z.array(z.string()).min(1),
    venue: z.string(),
    year: z.number().int(),
    kind: z.enum(['Conference', 'Workshop', 'Report', 'Preprint', 'In progress']),
    topics: z.array(z.string()).min(1),
    award: z.string().optional(),
    link: z.url().optional(),                // the official, published version
    arxiv: z.string().regex(/^\d{4}\.\d{4,5}$/, { message: 'Use the arXiv number, in quotes: "2404.12535"' }).optional(),
    site: z.url().optional(),                // the project's own website
    extra: z.array(z.object({ label: z.string(), url: z.url() })).optional(), // other buttons, such as a poster or an award page
    draft: z.boolean().default(false),       // true hides it from the built site
    summary: z.string(),
    abstract: z.string().optional(),         // the published abstract, word for word
    // Everything below is only for papers with something to play.
    demo: demo.optional(),
    hook: z.string().optional(),             // the question on the homepage
    invite: z.string().optional(),           // one or two sentences under it
    color: z.enum(['coral', 'leaf', 'yolk', 'petal', 'plum', 'plain']).default('plain'),
    featured: z.number().optional(),         // position on the homepage
  }),
});

const posts = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    summary: z.string(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { papers, posts };
