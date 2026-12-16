# Balevikit Tailwind CSS Hugo Theme

## Introduction

A Hugo theme built with Tailwind CSS v4 for business and service websites.
It is for you building a site with Hugo in this repository.

## Getting started

- Hugo ≥ 0.160.1 (`config.toml`)
- Node.js ≥22 (`package.json`)

```bash
npm install
npm run dev
npm run build
```

`npm run dev` serves `exampleSite` locally, and `npm run build` builds it with `hugo --minify`.

## Configuration

Set the site values in `hugo.toml`, as in `exampleSite/config/_default/hugo.toml`.
That file shows the required build stats and `hugo_stats.json` mount for Tailwind.
Dependency versions are in `package.json`, and the theme minimum is in `config.toml`.
Everything else is in the code: templates in `layouts/`, assets in `assets/`, text in `content/`, files in `static/`, and the example site in `exampleSite/`.

For browser-based editing with Decap CMS on Netlify (Identity widget, Git Gateway backend, activation steps), see [docs/decap-cms.md](docs/decap-cms.md).
