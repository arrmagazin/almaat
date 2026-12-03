# ALMAAT

A general-purpose layered knowledge base and vocabulary for cognitive modeling.

Read it at <https://almaat.web.app>.

## Purpose

Give parlang and related projects one shared base of terms.

## Goals

- Define foundational terminology for a personal ontology / cognitive KB
- Provide a browsable reference web app for the core concepts
- Serve as the terminology base for parlang and related projects

## Site and book

This repo hosts the site and builds the book, with tooling from the sibling checkouts `../arrmatura-books` (book, checks), `../arrmatura-support` (`ops/index-docs.ts`, base `tsconfig.json`) and `../arrmatura-web` (`arrmatura-web build` and `serve`, the hot reload server).

| Command | What it does |
| --- | --- |
| `npm run book` | `build/almaat.epub` and `.pdf` from `docs/` |
| `npm start` / `npm run stop` | Serves `www/` on :8091, rebuilds the UI and the docs index on change, hot-reloads the page (`arrmatura-web serve --hot`), opens the browser / frees the port |
| `npm run build` | `www/dist/` (the UI bundle from `index.ts` and its CSS), `www/index.json` (the docs tree) and `www/sitemap.xml` (one url per page the tree shows); all gitignored |
| `npm run deploy` | Builds, then deploys `www/` to Firebase Hosting |
| `npm run gates` | Checks the dependencies and the docs: links, indexes, diagrams. The content rules are in [.claude/CLAUDE.md](.claude/CLAUDE.md) |

- `www/` is the Firebase public root. `index.html` (the shell and its meta tags), `service-worker.js`, `favicon.svg`, `site.webmanifest` and `robots.txt` are the site's own, edited by hand. The meta tags repeat `package.json`: change both.
- `package.json` `book` (metadata) and `cover.png` are the book's inputs.
- The site serves `docs/` itself: `www/docs` is a symlink to `../docs`, and `www/index.json` lists the files under `docs/` that git does not ignore. A deploy publishes the working tree; there is no CDN or tag step.
