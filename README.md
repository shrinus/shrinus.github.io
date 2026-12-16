# shrinus.github.io

Personal site and blog, built with [Astro](https://astro.build) and deployed to GitHub Pages
by `.github/workflows/deploy.yml` on every push to `main`.

## Everyday use

```sh
npm install          # once
npm run dev          # live preview at http://localhost:4321 (drafts visible)
npm run new -- "Title of my post" music photography   # new draft post
npm run build        # what GitHub builds; output in dist/
npm run cv           # rebuild public/Srinivasan_Arumugham_CV.pdf from ~/Documents/Resume (phone removed)
```

Publish a post: set `draft: false` (or delete the line), commit, push. It is live a minute later.

## Where things live

| What | Where |
|---|---|
| Blog posts | `src/content/blog/YYYY-MM-DD-slug.md` → `/blog/slug/` |
| Post topics (tags) | `TOPICS` in `src/content.config.ts` |
| Photos page | drop images in `src/content/photos/`; the file name is the caption |
| CV, projects, contact | `src/data/cv.ts` (a hand-kept copy of `~/Documents/Resume/resume.typ`) |
| About page, headshot | `src/pages/about.astro`, `src/assets/headshot.jpg` |
| CV PDF | `public/Srinivasan_Arumugham_CV.pdf`, made by `npm run cv` (commit it after) |
| Home-page spectrum | `src/components/Spectrum.astro` |
| Colors, fonts, themes | `src/styles/global.css` (themes are CSS-variable blocks) |

Images in a post: put them next to it (e.g. `src/content/blog/images/`) and use a relative
path, `![alt](./images/x.jpg)`. Astro resizes them at build time. See the draft
`2026-12-15-post-template.md` for an example of everything.

## Getting a domain later

1. Add `public/CNAME` containing the domain (e.g. `srinivasan.dev`).
2. Change `site` in `astro.config.mjs`.
3. Point the domain's DNS at GitHub Pages and set it under the repo's Settings → Pages.
