# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Post text: corrections only, on request

Blog posts in `src/content/blog` are written by the owner. Do not write or rewrite them. When the owner asks, correct spelling and sentence structure, keeping their meaning and voice, and help publish and manage posts (frontmatter, file names, deploying). The site states this publicly (`src/pages/about.astro`, "About AI on this blog"). Site development, management, research and screenshots are fine. `sample-post.md` is a formatting template, not a post.

## Commands

```sh
npm install
npm run dev      # http://localhost:4321, includes drafts
npm run build    # to dist/, leaves drafts out
npm run preview  # serve the built site
```

Needs Node 22.23.4 or newer. There is no linter or test suite; `npm run build` is the check, and it validates post frontmatter.

## Deploying

The repo (`Cristian2554.github.io`) is public, and every push to `main` deploys to GitHub Pages. Anything committed is readable, including drafts. Commit with the repo's local `noreply` git identity. Leave `.obsidian/` out of commits.

## Architecture

A static Astro site with no client-side framework.

- `src/layouts/Notebook.astro` wraps every page: fonts, global CSS, header tabs and footer. A page passes `tab` to mark the active one. Tab colours come from position (`--tab1` to `--tab4`).
- Posts are a content collection (`src/content.config.ts`). The home page, blog index, `blog/[id].astro` and `rss.xml.js` all read them through `getPosts()` in `src/data/posts.ts`, which is where drafts are filtered. Do not call `getCollection` directly from a page.
- Text for jobs, games and projects is data in `src/data/work.ts`, and social links are in `src/data/site.ts`. Home and About copy is written inline in the pages.
- All styling is in `src/styles/notebook.css`. Post bodies are Markdown, so their elements are styled under `.prose`.
- Code blocks use Shiki (theme set in `astro.config.mjs`) on a black background. Their language label comes from CSS: a language with a display name different from its id needs a `pre[data-language='…']::before` rule.
- A new post tag needs the enum in `src/content.config.ts` and a `.tag.<name>` colour in the CSS.
- `public/me.jpg` appears on About only if the file exists at build time.

## Design decisions

Cozy notebook look, dark mode only, Kalam headings and Literata body. No ruled lines under text: they were tried and removed because everything looked emphasised. The site itself is the reference for design and text, not the earlier mockup.
