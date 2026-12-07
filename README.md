# toanbku.com

A personal site that is also a terminal. Type `help`, `ls`, `cat README`, or just click around.

```bash
curl -L toanbku.com           # the same site, in your real terminal
curl -L toanbku.com/dance     # two kittens dancing, in ascii
```

## What's inside

- **The terminal** (`/`): a fake shell with a tiny filesystem, projects, travel, music, a few games
  and 8-bit sound.
- **Articles** (`/articles`): long-form posts written in Markdown under `content/articles/`, each with
  its own share card and a table of contents.

## Writing an article

Add a file to `content/articles/`:

```md
---
title: The title
date: 2026-12-07
summary: One or two lines for the list and the share card.
---

Body in Markdown. Fenced blocks tagged `figure` render as ascii figures with a caption.
```

It shows up on `/articles`, in the terminal (`articles`, `read <slug>`) and in `curl` right away.

A Vietnamese version goes next to it as `<slug>.vi.md`, with the same front matter. It's served at
`/articles/<slug>/vi`, and both pages get an `en | vi` switch.

## Run it

```bash
npm install
npm run dev
```

Built with Next.js 16 and React 19, no other runtime dependencies. Deploys to Vercel on push to
`main`.
