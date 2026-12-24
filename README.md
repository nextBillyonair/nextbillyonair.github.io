# Bill Watson's website

**[Visit the site: nextbillyonair.github.io](https://nextbillyonair.github.io/)**

    npm install
    npm run dev      # see it at localhost:4321
    npm run build    # check everything and write dist/

## Add things

    npm run new paper my-paper
    npm run new post my-post
    npm run new demo my-demo
    npm run new news "What happened" /optional/link/

The first three make a folder with a template to fill in. The last adds a line to What's new.

- **Paper**: `src/content/papers/<name>/index.mdx`. The papers page, filters, BibTeX, feed and address all come from this file. Set `featured: 5` and a `color` to put it on the homepage.
- **Post**: `src/content/posts/<name>/index.mdx`. Remove `draft: true` to publish. "Writing" shows up in the menu with the first published post.
- **News**: `src/data/news.json`, one line each. The homepage column shows the latest eight and `/news/` shows them all. Published posts appear there by themselves.
- **Demo**: `src/demos/<name>/`. Export `mount(root)`. Put it in any paper or post with `<Demo name="<name>" />`. For a paper's main demo, set `demo: <name>` instead.

A paper with `draft: true` shows in `npm run dev` but not on the published site. Use `kind: In progress` for work that isn't public yet.

Inside papers and posts you can also use `<Bars caption="" unit="%" rows={[["Label", 50, true]]} />`.

A visitor downloads a demo's code only when they scroll close to it. If a demo animates, return `{ pause, resume }` from `mount` and the site will pause it when it is off screen.

The build stops if a required field is missing, a demo name is wrong, or two papers share a title or address.

Facts about you are in `src/data/me.js`. Patents are in `src/data/patents.json`.

## Go live

1. On a new branch of `nextbillyonair.github.io`, replace the old files with these.
2. In the repository settings, under Pages, set the source to "GitHub Actions".
3. Merge the branch. The workflow in `.github/workflows/deploy.yml` builds and publishes the site.

Old paper and patent addresses keep working.
