# Balevikit Tailwind CSS Hugo Theme

A minimal, opinionated Hugo theme for business and service websites, built with [Tailwind CSS v4](https://tailwindcss.com/).

[![Hugo](https://img.shields.io/badge/Hugo-≥0.160.1-ff4088?style=flat-square&logo=hugo)](https://gohugo.io/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-v4-38bdf8?style=flat-square&logo=tailwindcss)](https://tailwindcss.com/)
[![License](https://img.shields.io/badge/License-MIT-blue?style=flat-square)](LICENSE)

The theme ships a complete page structure — header, footer, SEO, and structured data — so you can focus on content. A new project needs as few as three files:

```text
mitt-prosjekt/
├── content/_index.md
├── hugo.toml
└── package.json
```

## Features

- **Zero-config SEO** — meta tags, Open Graph, and 10 Schema.org JSON-LD types generated automatically
- **Tailwind CSS v4** — processed directly by Hugo, no PostCSS config required
- **Responsive header & footer** — fully configured via `hugo.toml`, no template work needed
- **Image pipeline** — automatic WebP conversion and resizing via Hugo's image processing
- **Multilingual** — English, German and Norwegian Bokmål, plus Nynorsk labels for the shared frame
- **Tailwind Typography** — beautiful prose styling for markdown content out of the box
- **Lucide icons** — icon set included, used throughout the theme

## Requirements

- Hugo **≥ 0.160.1**. Builds verified with extended **0.160.1**; non-extended is not verified. Earlier versions are not supported.
- Node.js **≥22**; clean install/dev/build verified with **26.4.0**, npm **11.17.0**, Tailwind/CLI **4.2.2**, Typography **0.5.19**. Node 22/24 are not independently verified.
- Tailwind v4 requires modern browsers (Safari 16.4+, Chrome 111+, Firefox 128+).

## Run the component showcase

From this theme repository:

```bash
npm ci
npm run dev     # http://localhost:1313/
npm run build   # exampleSite/public/index.html
npm test        # small real-build regression checks; Node's built-in test runner
```

For the rendered long-title header regression, run `CHROME_BIN=/path/to/chromium npm test` with an existing Chromium executable. Without it, only that browser check is skipped; no browser dependency is installed or downloaded.

The scripts run **inside exampleSite**, so Tailwind reads that site's `hugo_stats.json`. Do not run `hugo --source exampleSite` from the theme root and assume the CSS is equivalent: the Tailwind working directory matters. No copied header/footer or new demo framework is used.

- `/`: fjord palette, system sans, two actions, three mixed footer columns.
- `/en/`: earth palette, serif headings, no actions, two columns.
- `/de/`: unconfigured default profile, one action, one column.
- Contact pages show the active menu and links to translations of that same page.

Read [DESIGN.md](DESIGN.md) for the shared visual rules and customer freedom.

## Getting Started

### 1. Create a new Hugo project

```bash
hugo new site mitt-prosjekt
cd mitt-prosjekt
git init
git submodule add https://github.com/andreasbalevik/balevikit-tailwindcss-hugo-theme.git themes/balevikit-tailwindcss-hugo-theme
```

### 2. Add `package.json`

The project needs `tailwindcss` and `@tailwindcss/cli` so Hugo's `css.TailwindCSS` pipeline can find the Tailwind CLI, and `@tailwindcss/typography` for prose styling. The `install` script installs the theme's own dependencies:

```json
{
  "name": "mitt-prosjekt",
  "private": true,
  "scripts": {
    "dev": "hugo server --disableFastRender",
    "build": "hugo --minify",
    "install": "cd themes/balevikit-tailwindcss-hugo-theme && npm install"
  },
  "devDependencies": {
    "@tailwindcss/cli": "^4.2.2",
    "tailwindcss": "^4.2.2"
  },
  "dependencies": {
    "@tailwindcss/typography": "^0.5.19"
  }
}
```

Then run:

```bash
npm install
```

This installs the project's dependencies and runs the `install` script, which installs the theme's dependencies.

### 3. Configure `hugo.toml`

A minimal working configuration:

```toml
baseURL = 'https://example.com/'
languageCode = 'en'
title = 'My Site'
theme = 'balevikit-tailwindcss-hugo-theme'

[build]
  [build.buildStats]
    enable = true
  [[build.cachebusters]]
    source = 'assets/notwatching/hugo_stats\.json'
    target = 'css'
  [[build.cachebusters]]
    source = '(postcss|tailwind)\.config\.js'
    target = 'css'
  [[build.cachebusters]]
    source = 'layouts/.*'
    target = 'css'

[module]
  [[module.mounts]]
    source = 'assets'
    target = 'assets'
  [[module.mounts]]
    source = 'hugo_stats.json'
    target = 'assets/notwatching/hugo_stats.json'
    disableWatch = true

[params]
  description = 'Short description of the business.'

[[menus.main]]
  name = 'Home'
  pageRef = '/'
```

The `build` configuration **and stats mount** above are required for the Tailwind/Hugo pipeline. The theme defers CSS processing until all pages have rendered, then scans their actual classes. Keep a mount for local `assets` so adding the stats mount does not hide your custom.css or images. Run Hugo from the consumer root.

### 4. Create homepage content

Create `content/_index.md`:

```yaml
---
title: "My Site"
description: "Short description of what you offer."
---
```

That's enough to get started.

### 5. Verify the setup

Run:

```bash
hugo --minify
```

If the build completes without errors, the project is set up correctly.

## Configuration

Keep the project as simple as possible. Start with these files:

- `hugo.toml` — title, baseURL, menus, and params
- `content/_index.md` — homepage content
- `assets/css/custom.css` — optional, only if you need to override the primary color

### Customizing the primary color

Create `assets/css/custom.css`:

```css
@theme {
  --color-primary: oklch(44% 0.11 244);
}
```

The theme imports this file automatically. No other CSS files are needed.

### A small design profile

Use optional `params.design` rather than duplicating the frame:

```toml
[params.design]
  dominant = '#f0f7fb'
  secondary = '#1d3640'
  accent = '#175a6c'
  font_body = 'sans'
  font_heading = 'serif'
```

All five fields are independent and optional. `dominant` controls the page/header surface, `secondary` the footer, and `accent` primary actions and existing primary-token styles. 60–30–10 is a composition guide, not a quota. Fonts are real system stacks: `sans` uses system-ui/Segoe UI/sans-serif; `serif` uses Georgia/Times New Roman/serif. No font service is loaded.

- Unconfigured defaults: white header, dark blue-grey footer, muted fjord-blue primary, system sans.
- Colours accept `#RRGGBB`. Dominant/secondary get measured black or white text. Accent must contrast at least 4.5:1 against white; invalid values fail the build. Prose links are underlined and get a readable foreground if the accent lacks contrast on the dominant surface.
- For the original five fields, configuration overrides **only supplied properties** after custom.css. Explicit `accent` also overrides `--color-primary`. Font-only configuration does not change colours. Explicit text-colour utilities remain effective, and `prose-invert` retains its inverse prose colours.
- Without a configured font, `--font-body`/`--font-heading` inherit `--font-sans`; existing custom.css font/primary tokens continue to work. For a licensed local font, supply `@font-face`, the local asset and fallback in custom.css rather than inventing a config font name.
- For CSS-only frame colours use `--color-dominant`, `--color-on-dominant`, `--color-secondary`, `--color-on-secondary`, `--color-accent`, `--color-on-accent`; CSS overrides are not automatically measured. Mixing CSS surface overrides with a partial config also needs a site-level contrast check.
- This is not a contrast guarantee for unchanged components, image overlays or local markup. Keep their own surfaces/text explicit and test the resulting site.

### Site-selected prose links

Set optional `prose_links = '#175a6c'` under `[params.design]` to choose the colour of non-inverted prose links, overriding the generated link colour (not `prose-invert`). It must reach **4.5:1 on both dominant and surface-tint**, or the build fails. Sites requiring 7:1, such as Balestrand, must select and measure their own `prose_links` value.

Without `prose_links` **and** without extra colour roles, the legacy link derivation and generated CSS remain unchanged. With extra roles, the default tries the configured accent, then a readable black/white foreground against both generated surfaces. `prose_links` alone does not activate the content-role set or the global dominant rules; without extra roles the theme's tint aliases dominant. CSS-only surface overrides still need a site-level contrast check.

### Optional content roles and expression tokens

The original five fields keep their behavior. Supplying **any** extra colour role opts into a complete content-role set, generated after custom.css; omitted content roles use derived/default values. Without an extra role or `prose_links`, the generated design CSS stays byte-identical. These roles expose Tailwind utilities; they do not add cards, forms or other theme-owned content components.

```toml
[params.design]
  dominant = '#f0f7fb'
  secondary = '#1d3640'
  accent = '#175a6c'
  surface-tint = '#e5eef2'
  text-muted = '#334b55'
  border-subtle = '#c5d4db'
  border-strong = '#647c87'
  accent-strong = '#0f4250'
  success = '#0b6519'
  warning = '#e8b43a'
  error = '#ba1a1a'
  focus = '#175a6c'
```

- `surface-tint` defaults to dominant mixed with 5% secondary (or dominant if necessary to preserve foreground contrast). Pair `bg-surface-tint` with `text-on-surface-tint`, including headings.
- `text-muted` defaults to foreground mixed with 20% dominant, `border-strong` with 30%; both fall back to full foreground when needed. Text needs 4.5:1, functional borders 3:1, and `focus` 4.5:1 against **both dominant and tint**. Invalid configured contrasts fail the build.
- `border-subtle` defaults to 15% foreground mixed into dominant. It is a decorative divider, **not** a sufficient field/control boundary; it has no minimum contrast requirement.
- `accent-strong` defaults to accent darkened 15%; use white text (minimum 4.5:1). `success`/`error` default to `#0b6519`/`#ba1a1a`; pair their backgrounds with `text-on-success`/`text-on-error`, whose black/white foreground is calculated. Include a written status, not colour alone.
- `warning` is **text only on dark secondary**, not on dominant/tint. It defaults to `#e8b43a`, falling back to secondary's foreground if a dark secondary needs more contrast. An explicit warning is validated at 4.5:1 against dark secondary; a light secondary is rejected for this use. Do not use the warning utility on light secondary.
- `theme-focus` uses `:focus-visible`, a 2px outline and 2px offset. Its default is currentColor; an activated role set uses dominant's foreground unless configured. Use it on dominant/tint content, not arbitrary dark/image backgrounds. Existing header/footer focus markup is unchanged.
- New additive types: `text-display` 32–48px, `text-headline` 24–36px, `text-title` 20–24px (weight 500), `text-body-copy` 16–18px (line-height 1.625), `text-ui-label` 14px. These do not globally resize headings or require a font.
- New widths: `max-w-reading` 768px, `max-w-framed` 896px, `max-w-content` 1216px. Existing container and radius utilities are untouched. See DESIGN.md for rhythm and customer freedom.

Only explicit **dominant** activates the global html background and body/heading foreground rules. Font-only or extra-role-only configuration does not reset those existing base colours. CSS-only overrides and other surfaces still require measured site-level contrast checks.

Profiles, menu data and frame text can be supplied under `[languages.<code>.params]`. The demo shows two profiles, real translated pages and a small local content-token example alongside the unchanged site-owned palette-depth example.

## Header

The header is provided by the theme and configured entirely via `[params]` in `hugo.toml`.

The theme also includes a built-in skip link to `#main-content` and an accessible mobile menu button with an explicit label and touch-friendly target size.

### Logo

The logo must be placed in the `assets/` folder (not `static/`). The theme uses Hugo image processing to optimize it — this requires the file to be available as a Hugo resource.

```toml
[params]
  logo = 'favicon/logo.png'   # path relative to assets/
```

The logo is automatically processed to WebP at the correct size. Provide a source file at least 72 px tall.

### Logo with site title

By default only the logo is shown. Set `logo_title = true` to display the logo and the site title side by side:

```toml
[params]
  logo       = 'favicon/logo.png'
  logo_title = true
```

| `logo` | `logo_title` | Result |
|--------|-------------|--------|
| set | not set / `false` | logo only |
| set | `true` | logo + title |
| not set | — | title text only |

### Navigation

Header menu links are set via `[[menus.main]]` (prefer `pageRef` for language-aware pages). Current pages and ancestors are marked; one child level is rendered as regular links, not a JavaScript dropdown:

```toml
[[menus.main]]
  name   = 'About'
  url    = '/about/'
  weight = 10
```

---

### Optional actions and translations

```toml
[params.header.secondary]
  label = 'Call us'
  url = 'tel:+4790000000'
[params.header.primary]
  label = 'Send an enquiry'
  url = '/contact/'
```

An action needs both label and URL; either or both may be omitted. Header action/footer link URLs support relative paths, fragments, HTTP(S), `tel:` and `mailto:`; unsupported schemes fail the build. Localize action labels and URLs under language-specific params. To disable an inherited action, set its label or URL to an empty string.

Language links appear only for actual `.Translations` of the current page, with `lang`, `hreflang` and full language names. A compact globe button with the current language code stays at the far right on desktop. In the compact header it remains on the row whenever it fits beside the retained actions and hamburger icon. Otherwise the same selector moves into the mobile menu, after its choices and any relocated actions. Inside the mobile menu its dropdown stays in normal flow, so scrolling does not clip the translations. Pages with translations but no menu choices or actions still have a mobile menu trigger. Its native `details`/`summary` dropdown also works without JavaScript; with JavaScript, Escape, outside click and leaving the selector close it. The demo includes NB/EN/DE; no fabricated home link replaces a missing translation.

The header follows Balestrand's rounded hover surfaces and hamburger/close icons. Navigation, language and hamburger controls use `primary/20` hover backgrounds without changing their text colour; the primary action retains its distinct solid surface. Icons are inline SVG. With JavaScript, the natural-height header is sticky. With actions, menu choices are centred in the space between the brand and action buttons; without actions, they align right, before the language control. Below **768 px** the header always uses the compact mobile disclosure, even with only a few choices. At **768 px and above**, the full row appears **only when all measured content fits**. The brand takes priority over optional controls. Compact layout keeps one row (69px with the standard 44px controls and 12px vertical padding): if the title and hamburger cannot fit, only the title is ellipsized. The full site name remains the brand link's accessible name; the logo is not shrunk. Within the remaining space, actions take priority, then language, then the trigger's visible label. Language moves into the menu only when it no longer fits on the row. Without actions or translations, choices remain visible on desktop until they no longer fit. Otherwise menu choices move into a disclosure with a labelled, bordered “Menu” hamburger. Its background fills the remaining viewport below the header, with scrolling for long menus. Its content uses the same container width and horizontal padding as the header and footer. Optional controls move into the menu before shortening the title. On narrower screens, actions move into the same disclosure. The trigger keeps its “Menu” label whenever it fits beside the retained actions, language and brand; otherwise only the hamburger icon is shown, with its accessible name preserved. Actions remain side by side, and long labels wrap. The Norwegian demo has six real menu destinations to demonstrate the intermediate layout; English and German retain the two-choice variants. Without JavaScript, the full title may wrap and navigation stays in normal flow.

A small synchronous header bootstrap in `utils/js.html` measures the completed header before its first paint, independently of the deferred UI script. It also applies to local copies of the header markup that retain the theme's data attributes; local overrides of `utils/js.html` must include this bootstrap. Without JavaScript the toggle is hidden and all navigation/actions stay visible in normal flow. Opening the hamburger moves focus to the first menu choice. Escape closes and returns focus; moving focus to a control outside the header or clicking outside closes the disclosure. A blur with no new focus target does not close it before a mobile tap on the toggle is handled. Resize, content changes and font loading recheck available space; switching layouts resets the disclosure and preserves visible focus. There is no modal, focus trap or body lock.

### Site-owned component JavaScript

The inline header bootstrap owns both the mobile menu and language selector and is always included. If the site initializes its own dialogs, dropdowns and carousels, opt out of the theme's other component script to avoid duplicate listeners:

```toml
[params.ui]
  skip_component_js = true
```

Omit the flag or set it to `false` to retain the existing component script. With `true`, the theme's modal, dropdown and carousel partials have no theme-provided behaviour; the site must initialize them itself. This does not disable the header or language selector. No automatic ownership detection or per-component switches are used.

## Footer

The footer is provided by the theme and configured entirely via `hugo.toml`.

### Contact info

Shown automatically when set:

```toml
[params]
  email   = 'post@example.com'
  phone   = '+47 900 00 000'
  address = 'Street 1, 5000 Bergen, Norway'
  orgnr   = '123 456 789'
```

### Social media

Use `[params.social]` with named keys. Supported platforms:

```toml
[params.social]
  youtube     = 'https://www.youtube.com/@example'
  instagram   = 'https://www.instagram.com/example/'
  facebook    = 'https://www.facebook.com/example'
  linkedin    = 'https://www.linkedin.com/company/example'
  twitter     = 'https://twitter.com/example'
  tripadvisor = 'https://www.tripadvisor.com/...'
```

Only platforms you specify are shown. The values are also used automatically in the JSON-LD `sameAs` field.

### Privacy link

```toml
[params]
  privacyUrl = '/privacy'
```

### Footer menu

Links in the info column of the footer are set via `[[menus.footer]]`:

```toml
[[menus.footer]]
  name   = 'Home'
  url    = '/'
  weight = 10

[[menus.footer]]
  name   = 'About'
  url    = '/about/'
  weight = 20
```

Footer columns are only rendered when they have content. One column uses a restrained, left-aligned width; two or three share the responsive grid. Long contact text wraps inside its column. Contact rows include decorative 20px inline SVG icons; social links use named icon tiles with 24px icons and at least 44×44px targets. TripAdvisor remains a text tile. Social links open in a new tab with `rel="noopener"`. Tiles use `on-secondary/10`; for a configured secondary where that tint would lower text contrast below 4.5:1, they retain the secondary surface. CSS-only colour overrides require their own contrast check. The bottom credit is localized: “Nettside levert av Balevik IT”.

### Mixed columns

Omit `params.footer.columns` to keep the existing automatic contact/social/footer-menu/privacy layout. An explicit array replaces that layout, with at most **three non-empty columns**:

```toml
[[params.footer.columns]]
  title = 'Contact'
  text = 'A short introduction.'
  contact = true

[[params.footer.columns]]
  title = 'Find us'
  links = [{label = 'Contact', url = '/contact/'}]
  social = true

[[params.footer.columns]]
  title = 'Opening hours'
  hours = [{label = 'Monday–Friday', value = '09–16'}, {label = 'Weekend', value = 'Closed'}]
  partial = 'components/footer-note.html'
```

Each column may combine `text` (plain escaped text), `contact`, `links`, `social`, `hours` and `partial`. `contact` and `social` reuse existing site params. Links need both `label` and `url`; hours need both `label` and `value`. Title-only and empty-data columns are omitted. Set `columns = []` under `[params.footer]` to leave only the credit row.

The optional local `layouts/partials/components/footer-note.html` receives a dictionary with `.page` and `.column`. It supplies column content only; use semantic markup and inherit the footer colours. It is an escape hatch, not a page builder.

---

## Structured Data (JSON-LD)

The theme automatically generates Schema.org structured data, but only when the page and its data actually make sense for the schema type. A central rule layer decides which schemas are eligible before any JSON-LD partial is rendered.


### Available schemas

| Schema | When rendered | Configuration |
|--------|--------------|---------------|
| `Organization` | Homepage only, when the site has org data (logo, contact info, address, social profile, or founder) | `title`, `baseURL` and relevant `[params]` |
| `WebSite` | Homepage only, when `title` and `baseURL` are set | `title`, `baseURL`, optional `params.description` |
| `LocalBusiness` | Homepage only, when `[params.schema].localBusiness = true` and business signals are present | `params.schema.localBusiness = true` + contact/business data |
| `FAQPage` | Pages with at least one `faq` item with both `question` and `answer` | `faq` in front matter |
| `WebPage` | Regular single pages outside `blog_section` and `product_section`, with `description` or `summary` | page front matter |
| `Article` | Single pages where article schema is explicitly enabled and the page has `description` or `summary` | `article: true` or `schema.article: true` |
| `BlogPosting` + Breadcrumb | Single pages in the section defined by `blog_section`, with `description` or `summary` | `blog_section` + description in front matter |
| `Product` + Breadcrumb | Single pages in the section defined by `product_section`, when the page actually contains product data or explicitly opts in | `product_section` + `product_info`, `product: true`, or `schema.product: true` |
| `ItemList` | Section and taxonomy pages that actually have child pages | no extra requirements |
| `VideoObject` | Pages where `video.thumbnailUrl` and either `video.contentUrl` or `video.embedUrl` are set | `video` in front matter |

### Params for JSON-LD

Add what you need to `[params]`:

```toml
[params]
  # Contact info (used in Organization and LocalBusiness)
  email   = "post@example.com"
  phone   = "+47 900 00 000"
  address = "Street 1, 5000 Bergen, Norway"

  # Address details for structured data
  addressLocality = "Bergen"
  addressRegion   = "Vestland"
  postalCode      = "5000"
  addressCountry  = "NO"

  # Geography
  latitude         = "60.3913"
  longitude        = "5.3221"
  areaServedRadius = "50000"

  # Business details
  founder    = "Your Name"
  author     = "Your Name"
  author_url = "https://example.com/about/"
  priceRange = "NOK 500-5000"
  hasMap     = "https://www.google.com/maps/place/..."
  currency   = "NOK"

  [params.schema]
    localBusiness = true

  # Social media — shown in footer and in the sameAs JSON-LD field
  # All keys are optional. Supported: youtube, instagram, facebook, linkedin, twitter, tripadvisor
  [params.social]
    instagram = "https://www.instagram.com/example/"
    facebook  = "https://www.facebook.com/example/"

  # Content sections — controls which sections get BlogPosting/Product schema
  blog_section    = "blog"       # default: "blog"
  product_section = "products"   # default: "products"
```

All params are optional. Missing data causes fields or entire schemas to be omitted.

### Front matter to activate schemas

#### FAQPage

Add `faq` directly to the page's front matter:


```yaml
---
title: "FAQ"
description: "Answers to common questions."
faq:
  - question: "What does it cost?"
    answer: "Prices start at NOK 2,500."
  - question: "How long does it take?"
    answer: "It depends on the scope and how quickly content is ready."
---
```

Only items with both `question` and `answer` are included in `FAQPage`.

#### Article

Use this on content pages that are genuinely articles, not on every subpage:

```yaml
---
title: "How to choose the right website"
description: "A practical guide for small businesses."
schema:
  article: true
---
```

You can also use `article: true` at the top level if you prefer a flat front matter structure.

#### BlogPosting

Blog posts get `BlogPosting` automatically when they are in the section defined as `blog_section` and have a `description` or enough content to generate a `summary`.

```toml
[params]
  blog_section = "blog"
```

#### Product

Product pages only get `Product` when they are in the section defined as `product_section` and the page actually contains product data or explicitly opts in.

```toml
[params]
  product_section = "products"
```

Enable `Product` in one of these ways:

```yaml
---
title: "Standard website"
description: "2–5 pages with custom design."
product: true
---
```

or:

```yaml
---
title: "Standard website"
description: "2–5 pages with custom design."
schema:
  product: true
---
```

Optional product info:

```yaml
---
title: "Standard website"
description: "2–5 pages with custom design."
product_info:
  sku: "WEB-STD-01"
  priceValidUntil: "2027-12-31"
  prices:
    - price: "5000"
    - price: "9000"
aggregateRating:
  ratingValue: "4.9"
  reviewCount: "12"
---
```

For domain-specific types like `TouristTrip`, override `_product.html` locally in your project.

#### VideoObject

Video schema is only rendered when a thumbnail and at least one video URL are provided:

```yaml
---
title: "How we work"
description: "A short video about our process."
video:
  name: "How we work"
  description: "A short video about our process."
  thumbnailUrl: "https://example.com/images/video-thumb.jpg"
  embedUrl: "https://www.youtube.com/embed/abc123"
  duration: "PT1M30S"
  uploadDate: "2026-03-21T16:00:00+01:00"
---
```

Use `contentUrl` instead of `embedUrl` if you host the video file yourself.

#### WebPage

Regular single pages outside `blog_section` and `product_section` get `WebPage` automatically when they have a `description` or enough content to generate a `summary`.

#### ItemList

List pages and taxonomies get `ItemList` automatically when they have child pages to list.

### Overriding schemas per project

Place a file in `layouts/partials/seo/json-ld/` in your project to override a specific schema. Hugo prefers the project's file over the theme's.

```text
layouts/
└── partials/
    └── seo/
        └── json-ld/
            └── _localbusiness.html   ← overrides the theme's version
```

Typical use: projects with highly specific schemas (TouristDestination, FoodEstablishment, MedicalBusiness, etc.) that don't fit into generic params.

## What you typically should not create

When setting up a new project with this theme, you normally should not create:

- `layouts/`
- custom partials
- a custom header or footer
- extra CSS files
- local Tailwind configuration

Only add local overrides when the project actually requires them.

> [!NOTE]
> The theme already provides a header, footer, Tailwind setup, SEO partials, image partials, and container/typography defaults. Avoid local `layouts/`, partials, and extra CSS until you genuinely need them.


## Minimal project structure

A new project can look like this:

```text
mitt-prosjekt/
├── content/
│   └── _index.md
├── themes/
│   └── balevikit-tailwindcss-hugo-theme/
├── hugo.toml
└── package.json
```

If you want to override the primary color, add:

```text
assets/
└── css/
    └── custom.css
```

## For AI agents and automation

When setting up the project automatically, follow this order:

1. Create a new Hugo project.
2. Add the theme as a git submodule.
3. Create `package.json` in the project root with the Tailwind devDependencies and the `install` script.
4. Create `hugo.toml` with `theme`, `build` and the stats/asset mounts shown above.
5. Create `content/_index.md`.
6. Run `npm install`.
7. Run `hugo --minify`.
8. Do not create local `layouts/` or CSS overrides unless you need them.

The safest default is to use the theme as-is first, then add small overrides as needed.

## Custom templates

The theme owns `layouts/_default/baseof.html`. Your project should not create its own `baseof.html`.

When you need a local template, it should only define the `main` block:


```go-html-template
{{ define "main" }}
<section class="bg-white">
  <div class="container">
    <h1 class="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.2] tracking-[-0.015em] text-balance mt-0 mb-6">
      Hello world
    </h1>
    <p class="text-xl leading-relaxed text-pretty">
      This content is rendered inside the theme's base layout.
    </p>
  </div>
</section>
{{ end }}
```

For example, to override the homepage create `layouts/_default/home.html`:

```go-html-template
{{ define "main" }}
<section class="bg-white">
  <div class="container">
    <h1 class="text-3xl md:text-4xl lg:text-5xl font-medium leading-[1.2] tracking-[-0.015em] text-balance mt-0 mb-6">
      Hello world
    </h1>
  </div>
</section>
{{ end }}
```

This still gives you the header, footer, SEO, CSS, and scripts from the theme.

**Rules:**
- Do not create a local `baseof.html` without a very good reason
- Do not copy the header or footer into your project
- Use `{{ define "main" }}` in local templates
- Let the theme handle the rest

## Development

```bash
npm run dev
```

## Build

```bash
npm run build
```
