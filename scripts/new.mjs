// npm run new paper my-paper   |   npm run new post my-post   |   npm run new demo my-demo
// npm run new news "What happened" /optional/link/
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const [kind, name] = process.argv.slice(2);
const today = new Date();
const day = [today.getFullYear(), today.getMonth() + 1, today.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
if (kind === 'news') {
  const link = process.argv[4];
  if (!name) { console.log('Use: npm run new news "What happened" /optional/link/'); process.exit(1); }
  const file = 'src/data/news.json';
  const line = JSON.stringify({ date: day.slice(0, 7), text: name, ...(link && { link }) });
  writeFileSync(file, readFileSync(file, 'utf8').replace('[', `[\n  ${line},`));
  console.log(`Added to the top of ${file}`);
  process.exit(0);
}
const files = {
  paper: ['src/content/papers', 'index.mdx', `---
title: "Full title"
short: "Short name"
path: ${name}
authors: ["William Watson"]
venue: "Venue ${today.getFullYear()}"
year: ${today.getFullYear()}
kind: Conference
topics: ["Agents"]
# award: "Oral"
# link: https://the-published-version
# arxiv: "0000.00000"
summary: "One plain sentence on what the paper does."
# To make it playable, run "npm run new demo ${name}" and uncomment these.
# demo: ${name}
# hook: "The question that makes someone want to try it?"
# invite: "One or two sentences on how to play."
# color: coral
# featured: 5
---

## What the game shows

## What we found
`],
  post: ['src/content/posts', 'index.mdx', `---
title: "Post title"
date: ${day}
summary: "One plain sentence for the list and the feed."
draft: true
---

Start writing here. To place a demo in the text, use its folder name:

{/* <Demo name="bandit" /> */}
`],
  demo: ['src/demos', 'index.js', `import css from './style.css?inline';

function mount(root) {
  root.innerHTML = '<p>Your demo goes here.</p>';
  // For anything that animates, return { pause() {}, resume() {} }.
}
export default { mount, css };
`],
};
if (!files[kind] || !/^[a-z0-9-]+$/.test(name ?? '')) {
  console.log('Use: npm run new paper|post|demo lowercase-name'); process.exit(1);
}
const [base, file, text] = files[kind];
const dir = `${base}/${name}`;
if (existsSync(dir)) { console.log(`${dir} already exists.`); process.exit(1); }
mkdirSync(dir, { recursive: true });
writeFileSync(`${dir}/${file}`, text);
if (kind === 'demo') writeFileSync(`${dir}/style.css`, '');
console.log(`Created ${dir}/${file}`);
