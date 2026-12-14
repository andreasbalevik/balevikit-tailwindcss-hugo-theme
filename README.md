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
- **Shared typography** — standard Tailwind sizes, a relative 112.5% root, Inter and consistent HTML/prose defaults in `assets/css/styles.css`
- **Image pipeline** — automatic WebP conversion and resizing via Hugo's image processing
- **Multilingual** — English, German and Norwegian Bokmål, plus Nynorsk labels for the shared frame
- **Tailwind Typography** — beautiful prose styling for markdown content out of the box
- **Local SVG graphics** — Heroicons Outline for content and actions, without JavaScript or external requests.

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
```

The scripts run **inside exampleSite**, so Tailwind reads that site's `hugo_stats.json`. Do not run `hugo --source exampleSite` from the theme root and assume the CSS is equivalent: the Tailwind working directory matters. No copied header/footer or new demo framework is used.

The demo is split into three areas in the main menu, in every language:

- `/innhold/`: a text-only example article showing typography, heading levels and text elements together.
- `/komponenter/`: shared hero and card variants, icons and form field styles, each shown with a short explanation. The image-panel hero also provides the page's only `h1`.
- `/bilder/`: the same photo in every image preset, custom sizes and container widths, the carousel, alt-text/loading variants, and the breakpoint sources. In development the breakpoint indicator strip is enabled (`showBreakpointIndicator`), so the active breakpoint is visible while resizing.

Language profiles on the homepages (the three areas exist in all three languages):

- `/`: fjord palette, system sans, two actions, three mixed footer columns.
- `/en/`: earth palette, serif headings, no actions, two columns.
- `/de/`: unconfigured default profile, one action, one column.

Read [DESIGN.md](DESIGN.md) for the shared visual rules and customer freedom.

## Getting Started

The normal setup is three files: `package.json`, `hugo.toml` and `content/_index.md`, plus the theme submodule. Start with the defaults; add three colours and font choices only when you have a customer profile. No local header, footer, base layout or component framework is needed.

The shared header/footer, type scale, spacing and restrained shapes carry the Balevik IT identity. Customer text, photographs, colours and fonts make each site its own. The demo attaches profiles to languages only to showcase variants; a real site can use one profile across all languages.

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

A successful build verifies compilation, not the rendered UI. Check the site in a browser as described under [Verification in theme and consuming projects](#verification-in-theme-and-consuming-projects).

## Hero

An image, short introduction and button can make a useful opening when they suit the content; a hero is not mandatory. Choose form placement for the task: for example, a booking form may need its own page, while a short contact form can sit on the page where it is needed. See `DESIGN.md` for the design principles.

Use `components/hero.html` for a left-aligned title, optional description and actions:

```go-html-template
{{ partial "components/hero.html" (dict
    "page" .
    "src" "images/hero.jpg"
    "alt" "A boat on the fjord"
    "description" .Description
    "alwaysOverlay" true
    "tall" true
    "primary" (dict "label" "Contact us" "url" "#contact")
) }}
```

By default the image sits above the text on mobile, with a palette-based gradient behind the text on larger screens. Set `alwaysOverlay` to put text over the image on mobile too, and `tall` for more space above it on desktop and on mobile when using an overlay. Use `variant: banner` for even spacing and a primary-colour background; omit `src` for a solid colour, or include it for an image under a gradient. Image heroes need `src`; `page` supplies the title and allows page-bundle images. Pass `title` to override the page title, or when no page is provided. Use an empty `alt` only for decorative images.

Optional `primary` and `secondary` actions contain `label` and `url`; URLs are validated. `credit`, `label`, `id`, `mobileBackground` (`secondary` or `white`), `gradient`, `badge`, `showTags`, and `showVardeBadge` are optional. The last two use page data. The component renders an `h1` by default; `sectionHeading: true` renders an `h2` for demonstrations or subsections. Use `loading: lazy` and `fetchpriority: low` for images below the initial viewport. `imgClass` overrides the image utilities for banners; retain `w-full h-full object-cover`.

Images use `components/images/image.html` with the `hero` preset, responsive WebP/JPEG sources and eager loading by default. Check image crops and text contrast against the actual background. Existing calls to `components/hero/image.html` and `components/hero/banner.html` remain supported.

## Sections

Use `components/section.html` for a shared `<section>` wrapper and one inner container. Render section-specific content in a site partial, then pass its output:

```go-html-template
{{ $content := partial "sections/services-content.html" . }}
{{ partial "components/section.html" (dict
    "id" "services"
    "ariaLabelledby" "services-heading"
    "spacing" "md"
    "background" "surface"
    "class" "border-b border-on-surface/25"
    "content" $content
) }}
```

The content partial owns headings and other section content; it must give `services-heading` to its heading. `spacing` accepts only `sm`, `md` or `lg`, and defaults to `md`. These are spacing levels, not viewport breakpoints. The rem values are top and bottom padding on each side at the theme's 18px root:

| Level | Utilities | Default | At 1024px (`lg:`) | At 1536px (`2xl:`) |
| --- | --- | --- | --- | --- |
| `sm` | `!py-8 lg:!py-12 2xl:!py-16` | 36px | 54px | 72px |
| `md` | `!py-12 lg:!py-16 2xl:!py-20` | 54px | 72px | 90px |
| `lg` | `!py-16 lg:!py-24 2xl:!py-28` | 72px | 108px | 126px |

`md` matches the theme container's existing 3/4/5rem block padding. `sm` and `lg` provide smaller and larger steps. The partial applies the selected vertical padding to its inner container with important Tailwind utilities, replacing the container's own block padding rather than adding to it; horizontal gutters and maximum width remain intact.

`background` is optional and defaults to `none`. Accepted palette roles are `dominant`, `surface`, `secondary` and `accent`; each applies its matching `text-on-*` foreground. No alternating colours are imposed. Use `class` for additional section classes, `style` for trusted CSS, `dataAttributes` for data-attribute suffix/value pairs, `containerClass` to replace the inner `container` utility, and `id`, `ariaLabel` or `ariaLabelledby` for the section. Set only one of `ariaLabel` and `ariaLabelledby`. Invalid spacing, background roles or data-attribute names stop the Hugo build. For custom image/gradient backgrounds, leave the palette `background` unset and supply a class/style with a readable foreground. Markdown `.prose` has its own colour variables; configure its foreground explicitly on non-dominant surfaces.

More complex sections can keep their existing semantic markup, custom containers or image behaviour until they are deliberately migrated. Avoid wrapping content that already has a section container in another padded container.

## Cards

Use `components/card.html` for a heading and short description, optionally with an image above the text or a decorative Heroicon beside the heading:

```go-html-template
{{ partial "components/card.html" (dict
    "page" .
    "src" "images/example.jpg"
    "alt" "A boat on the fjord"
    "title" "Fishing trips"
    "description" "Explore trips on the fjord."
    "url" (relLangURL "trips/")
    "headingLevel" 3
) }}
```

`title` is required. Omit `src` for a text-only card, or use `icon` with a Heroicon name instead of `src`. Set `alt` to describe an informative image, or to an empty string when it is decorative. Pass `page` for page-bundle images. Images use the `card` preset and lazy loading; a missing image produces a Hugo warning. Pass `sizes` (e.g. `"100vw"` or `"50vw"`) when the card sits outside the one-third grid column the `card` preset assumes for `sizes`. The heading defaults to `h2`; choose `headingLevel` from 2–6 to fit the page hierarchy.

Omit `url` for a non-interactive card. URLs accept relative paths and `http`, `https`, `tel` and `mailto` schemes. With `url`, the heading is a link and the entire card is its click target; do not put other interactive controls inside it. Optional `linkLabel` adds a visible action cue, and `date` accepts a Hugo date.

For custom content, use the card as a Hugo partial decorator and set `content` to `true`:

```go-html-template
{{ with partial "components/card.html" (dict
    "content" true
    "title" "Fishing trips"
    "url" (relLangURL "trips/")
    "linkLabel" "Explore trips"
) }}
  <div class="p-6">
    <h3 class="text-xl mt-0">{{ .title }}</h3>
    <p>Explore trips on the fjord.</p>
    <ul class="list-disc pl-5 mb-0"><li>Guided trips</li><li>Equipment included</li></ul>
  </div>
{{ end }}
```

The block supplies all content and its layout, including any heading, image, icon, price or badge. Pass everything the block needs in the dictionary: the block receives that dictionary as its context and cannot use variables from the surrounding template. Use the theme's image and icon partials where appropriate. `title` is required and identifies a linked card for assistive technology; include a matching visible heading in the block. For linked custom cards, `linkLabel` is required and appears with an arrow; one link wraps the whole card. Do not add other links, buttons, form controls or elements with `tabindex` inside it. Omit `url` for a card without a whole-card link; its content can have independent actions. Standard content parameters such as `src`, `icon`, `description`, `date` and `headingLevel` do not render automatically in custom-content mode. Check colours and contrast if you override the theme.

## Icons

Use the theme partial rather than copying SVG markup into consumer templates.

### Heroicons

```go-html-template
{{ partial "components/icon.html" (dict "name" "computer-desktop" "class" "size-10 shrink-0 text-primary mb-4") }}
```

The partial renders local **Heroicons 2.2.0, 24px Outline** SVGs, inheriting text colour through `currentColor`. Default classes are `size-6 shrink-0`; supplied classes replace that default, so retain `shrink-0` for icons in flex layouts. Icons are decorative (`aria-hidden="true"`, `focusable="false"`): keep a visible text label, or give an icon-only button/link an accessible name. Unknown names fail the build rather than silently disappearing.

Included names: `computer-desktop`, `code-bracket-square`, `server-stack`, `cog-6-tooth`, `arrow-right`, `arrow-top-right-on-square`, `paper-airplane`, `photo`, `document-text`, `squares-2x2`. Add only needed official Outline SVGs under `assets/icons/heroicons/`; preserve the bundled MIT licence. Source: [Heroicons](https://github.com/tailwindlabs/heroicons/tree/v2.2.0/optimized/24/outline).

Use 20–24px icons next to actions, 28px next to an option heading, and 40px for a service. Do not add an icon to every paragraph or mix styles inside the same content group.

The theme no longer loads Lucide. When upgrading, replace `data-lucide` icons with the icon partial in templates, or use a local shortcode that calls it for Markdown content. Calls to `utils/lucide-icons.html` must be removed; move any custom code from overrides of that partial to `custom-script-head.html`.

## Upgrading: removed components

The theme no longer provides `components/byline.html`, `components/faq.html`, `components/format/price.html`, `components/section-heading.html`, `components/statement-band.html` or `components/patterns/graph-paper.html`. If your site uses one, copy the partial from the previous theme version into the same path under your site's `layouts/partials/` before upgrading, or replace its calls. Copy any dependencies your site needs too; Graph Paper also needs `assets/patterns/graph-paper.svg`.

If you keep Graph Paper, retain its visible linked attribution: Graph Paper by Steve Schoger / [Hero Patterns](https://heropatterns.com/), [CC BY 4.0](https://creativecommons.org/licenses/by/4.0/); colour and opacity adapted. The pattern is not MIT-licensed theme code.

The old partials under `components/images/deprecated/` have also been removed. Replace image calls with `components/images/image.html` and carousel calls with `components/images/carousel.html`. Their arguments and crops differ from the old partials; check the new partials' usage and review the images after upgrading.

## Configuration

Use the existing Hugo configuration for site identity, menus and frame data. `assets/css/custom.css` is optional for local fonts or genuinely site-specific tokens; it is not a second required setup path. Existing CSS-based primary colour overrides remain supported.

### A small design profile

Use optional `params.design` rather than duplicating the frame:

```toml
[params.design]
  dominant = '#f0f7fb'
  surface = '#dcebf2'
  secondary = '#1d3640'
  accent = '#175a6c'
  font_body = 'sans'
  font_heading = 'serif'
```

All six fields are independent and optional. `dominant` controls the page/header surface, `surface` a calm section/card surface, `secondary` the footer and selected highlighted sections, and `accent` primary actions and existing primary-token styles. The site's profile and content determine the balance; no colour percentages or section sequence are required. The `sans` stack uses self-hosted Inter, then system-ui/Segoe UI/sans-serif; `serif` uses Georgia/Times New Roman/serif. No external font service is loaded.

- Use calm surfaces for everyday content and colour for deliberate emphasis. A harmonious palette is a starting point, not proof that its foreground/background pairs are readable.
- Unconfigured defaults: white header, dark blue-grey footer, muted fjord-blue primary, self-hosted Inter; body text is `text-base` (18px at a 16px browser default), weight 400, line-height 1.5 and #1f2c3d. Typography defaults are described below.
- Colours accept `#RRGGBB`. Dominant/surface use #1f2c3d when it meets 4.5:1 contrast; otherwise they fall back to measured black or white. Secondary retains the contrast-maximizing black or white foreground. Accent must contrast at least 4.5:1 against white; invalid values fail the build. Prose links are underlined and get a readable foreground if the accent lacks contrast on the dominant surface.
- Configuration overrides **only supplied properties** after custom.css. Explicit `accent` also overrides `--color-primary`. Font-only configuration does not change colours. Explicit text-colour utilities remain effective, and `prose-invert` retains its inverse prose colours.
- Without a configured font, `--font-body`/`--font-heading` inherit `--font-sans`; existing custom.css font/primary tokens continue to work. Inter is bundled under the SIL Open Font License in `static/fonts/OFL.txt`. To use a different licensed font, supply `@font-face`, the local asset and fallback in custom.css rather than inventing a config font name.
- For CSS-only frame colours use `--color-dominant`, `--color-on-dominant`, `--color-surface`, `--color-on-surface`, `--color-secondary`, `--color-on-secondary`, `--color-accent`, `--color-on-accent`; CSS overrides are not automatically measured. Mixing CSS surface overrides with a partial config also needs a site-level contrast check.
- **WCAG 2.2 AA contrast is required for every site using the theme.** Normal text, including placeholders and text links, needs at least 4.5:1 against its actual background; large text (at least 24 CSS px, or 18.67 CSS px bold) needs 3:1. Essential icons, control boundaries and visual states need 3:1 against adjacent colours. Do not convey information by colour alone.
- The palette checks are not a guarantee for unchanged components, CSS overrides, translucent colours, image overlays or local markup. Measure the actual foreground and background in every relevant state, including hover and keyboard focus, and across gradients and images. Keep surfaces and text colours explicit; recheck each site after palette or component changes.

#### Complete surface pairs

Use the background and its foreground together. Ordinary headings and paragraphs inherit the foreground; avoid unrelated grey text on a coloured surface.

| Surface | Wrapper | Text link | Accent-button boundary and focus |
| --- | --- | --- | --- |
| Page | `bg-dominant text-on-dominant` | Inherited colour, underlined | `border-on-dominant focus-visible:outline-on-dominant` |
| Calm section | `bg-surface text-on-surface` | Inherited colour, underlined | `border-on-surface focus-visible:outline-on-surface` |
| Highlighted section | `bg-secondary text-on-secondary` | Inherited colour, underlined | `border-on-secondary focus-visible:outline-on-secondary` |

Keep the primary action `bg-accent text-on-accent`. Its border separates it from the surrounding surface even when accent and surface colours are similar. The focus outline uses the surface foreground, not the button's text colour. Keep hover readable; the example changes underline rather than making colours translucent.

```html
<section class="bg-secondary text-on-secondary">
  <div class="container">
    <h2>A highlighted section</h2>
    <p>Use this surface when the content needs emphasis.</p>
    <a href="#demo-icons" class="underline underline-offset-2 focus-visible:outline-2 focus-visible:outline-offset-2">See the icons</a>
    <a href="#demo-cards" class="inline-flex items-center min-h-11 rounded-md border border-on-secondary bg-accent px-5 py-3 text-sm font-semibold text-on-accent hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-on-secondary">See the card examples</a>
  </div>
</section>
```

This is ordinary HTML, not a new component or required layout. Markdown `.prose` owns its text colours: use explicit `prose-*` colour modifiers on a different surface, or `prose-invert` on a verified dark surface; do not assume that it inherits the wrapper's full pair. The examples at `/komponenter/#demo-colors` show a calm and a highlighted surface with heading, text, link and primary action. Check both in normal, hover and keyboard-focus states.

Profiles, menus and frame text may also be set under `[languages.<code>.params]`. The demo uses different profiles per language to show alternatives; real sites can use one profile for every language.

### Typography

The theme keeps Tailwind's normal text tokens and utilities. `html { font-size: 112.5%; }` gives an 18px root when the browser default is 16px, while respecting larger user font preferences. Inter is self-hosted; headings use weight 600, body and introductions 400. Footer column headings retain weight 500.

| Role | Standard | Size / line height at an 18px root |
| --- | --- | --- |
| Page H1 | `text-4xl font-semibold` | 40.5 / 45px |
| Section H2 | `text-3xl font-semibold` | 33.75 / 40.5px |
| Subsection H3 | `text-2xl font-semibold` | 27 / 36px |
| H4 / compact card title | `text-xl font-semibold` | 22.5 / 31.5px |
| H5 | `text-lg font-semibold` | 20.25 / 31.5px |
| H6 | `text-base font-semibold` | 18 / 27px |
| Hero introduction (mobile / desktop) | `text-lg md:text-xl font-normal` | 20.25 / 31.5px, then 22.5 / 31.5px |
| Section introduction | `text-lg font-normal` | 20.25 / 31.5px |
| Body, lists and inputs | inherited / `text-base font-normal` | 18 / 27px |
| Navigation / labels | `text-sm font-medium` | 15.75 / 22.5px |
| Primary action | `text-sm font-semibold` | 15.75 / 22.5px |
| Metadata / help | `text-sm font-normal` | 15.75 / 22.5px |

Keep the main content hierarchy descending: H1, hero introduction, section H2, section introduction, H3, then H4. The hero introduction grows from `text-lg` on mobile to `text-xl` from `md`; section introductions stay `text-lg`. Supporting paragraphs, labels and actions use their smaller body or label roles, never a size larger than a higher-level heading. HTML heading defaults are responsive-independent. Semantic heading levels still describe the document: the shared card intentionally uses compact `text-xl` at any supported heading level, and the footer keeps compact column headings. Body text stays the same size below every heading. An introduction is an explicit role, never inferred from a paragraph's position after H1.

Render Markdown through `components/prose-content.html`. The theme extends `prose` once with standard heading/strong modifiers and `text-base`, so articles and ordinary body have the same 18px/27px rhythm. Keep the plugin's paragraph/list spacing. Do not use general `prose-lg`: at root18 it is 20.25px, not 18px. Text blocks have a centered `max-w-2xl` reading measure (756px at root18); media can use the surrounding width. Links retain underlines and keyboard focus.

The old `text-display-*`, `text-headline-*`, `text-title-*`, `text-body-*`, `text-label-*`, `--type-base` and `--type-ratio` are removed. Migrate consumers' templates **and CSS `@apply` references** together with their theme pin; alias removal alone can silently remove styles or stop a build. Recheck existing numeric size classes too: they now use normal Tailwind values.

Keep the shared root and role mapping across sites; do not recreate local scales or global paragraph/heading overrides. A deliberate root exception can use the existing `assets/css/custom.css` entry point, for example `@layer base { html { font-size: 100%; } }`; it must be evaluated across the whole site. Root also scales rem-based padding, gaps, widths and controls. The frame retains its fixed 1280px maximum and existing breakpoints. Author root changes do not by themselves move rem media-query breakpoints, which use the browser's initial font size.

A published change reaches consumers when their theme submodule pin is updated. To use a local worktree without publication, a consumer can replace the theme import in its local Hugo configuration:

```toml
# Local preview override, loaded after the site's existing configuration.
theme = []

[module]
  replacements = 'github.com/andreasbalevik/balevikit-tailwindcss-hugo-theme -> /absolute/path/to/theme-worktree'
  [[module.imports]]
    path = 'github.com/andreasbalevik/balevikit-tailwindcss-hugo-theme'
```

Load this file with `--config <site-config>,<local-override>` on each Hugo command. Run `hugo config mounts` to confirm that layouts/assets/static resolve from that worktree, then `hugo --minify` or `hugo server --disableFastRender --port 4001`. A replacement of the legacy short theme name alone is not sufficient: disable the submodule theme and use the full module import as shown. Keep the consumer's local assets and stats mounts. This is a development override, not a theme revision update; remove it when the matching pin is published. The theme's own preview is `npm run dev -- --port 4000`.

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

An action needs both label and URL; either or both may be omitted. Header action/footer link URLs support relative paths, fragments, HTTP(S), `tel:` and `mailto:`; unsupported schemes fail the build. Localize action labels and URLs under language-specific params. To disable an inherited action, set its label or URL to an empty string. An action may set an optional `icon` (`phone`, `calendar`, `mail`, `arrow-right` or `external-link`) shown as a small inline icon before the label; other values are ignored with a build warning.

Language links appear only for actual `.Translations` of the current page, with `lang`, `hreflang` and full language names. The native `details`/`summary` selector stays beside the brand and works without JavaScript. Escape, outside click and leaving the selector close it when JavaScript is enabled.

The header uses a regular **1024px (`lg:`) breakpoint**. Below it, JavaScript shows a menu button and toggles navigation and actions together. Above it, navigation and actions are visible and may wrap when content needs more space. The brand title wraps when it needs more space, including within long words. There is no width measurement, DOM relocation, fixed-height promise or first-paint bootstrap.

One deferred `assets/js/theme.js` owns the mobile menu, language selector, back-to-top visibility and the theme carousel with its fullscreen view (`components/images/carousel.html`). Do not initialize the same controls in a local script. Opening the menu focuses its first link; Escape closes it and returns focus to the button. Outside click and focus leaving the header close it. There is no modal, focus trap or body lock for navigation. Without JavaScript, the menu button is hidden and navigation/actions remain visible in normal flow.

The back-to-top control is a native link to the focusable `#main-content` target and uses a local Heroicon. It works without JavaScript and external icon scripts. JavaScript hides it near the top, except while it has keyboard focus; native navigation and CSS handle scrolling and reduced motion.

`theme.js` contains only JavaScript that is part of the theme. Site-specific JavaScript, such as booking modals, filters, custom galleries or native `<dialog>` handling, belongs in the site's own file (for example `assets/js/site.js`) loaded from the site's `layouts/partials/custom-script.html`. Do not override `layouts/partials/utils/js.html` or put site logic in `theme.js`. The theme's fullscreen carousel controls only its own `<dialog>` elements.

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

Footer columns are only rendered when they have content. One column uses a restrained, left-aligned width; two or three share the responsive grid. Long contact text wraps inside its column. Contact rows include decorative 20px inline SVG icons; social links use named icon tiles with 24px icons and at least 44×44px targets. TripAdvisor remains a text tile. Social links open in a new tab with `rel="noopener"`. Tiles use `on-secondary/10`. Check icon/text contrast on the actual tinted surface when choosing a palette, particularly for mid-tone secondary colours; there is no automatic tile adjustment. The bottom credit is localized: “Nettside levert av Balevik IT”.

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


### Launch a business site

1. Set the public HTTPS `baseURL` and use the business name as `title`. Write a homepage heading and introduction that explain what customers can get, where you serve them and how to get in touch. Link directly to the main offers.
2. Fill in the contact fields below using the same details customers see on the page. Only include official profiles. For a physical location, set `params.schema.localBusiness = true` and supply the public address. Use `streetAddress` for the street alone if `address` also includes directions or a country.
3. Give each important page a distinct `title`, `description` and a relevant photo in `images` with `src` and `alt`. Set `params.ogImage` and `params.ogImageAlt` for pages without a photo. Use `seoTitle` when the visible heading needs more context in search.
4. Build with `hugo --minify`. Review SEO warnings for missing page images, missing titles or descriptions, missing local addresses and production homepages marked noindex. Inspect the generated canonical, robots, language links and sitemap before publishing. Check the deployed URL in Search Console and track queries, clicks and enquiries for each important page.

The theme links the website and its publisher through a shared business ID. If a local template already uses an ID like `https://example.org/#verksemd`, set `businessFragment = "verksemd"` under `[params.schema]` to preserve it. Use the same fragment across languages. If you override `seo/json-ld/_organization.html`, emit an Organization with an `@id` from `partial "seo/json-ld/_business-id.html" .` whenever the organization rule is enabled; otherwise the website's publisher reference can point to a missing entity.

### Publish a site guide for AI search

Use the same business name, description and [official profiles](#social-media) as the website. The theme reads titles, descriptions and public URLs from Hugo. Keep author details with the [article](#article). Link to a [service](#add-a-service), [product](#product) or [blog post](#blogposting) once it has a public page.

Merge these settings into the site's Hugo configuration. Place the first line before any TOML table.

```toml
enableRobotsTXT = true

[params]
  llmsPages = ["/services", "/products", "/contact"]
```

- Replace the example paths with content paths from your project. The homepage is included automatically. Hugo resolves each path in the current language. Use language-specific lists under `[languages.en.params]` and similar tables when offers differ.
- Leave out `llmsPages` to disable generation or keep an existing `static/llms.txt` or custom generator. The theme skips pages without HTML output and pages marked `noindex` or `none`. Unknown paths produce a build warning. Automatic generation does not support Hugo multihost sites; provide a guide for each host instead.
- The shared `robots.txt` allows crawling and lists the default sitemap on an indexable production homepage. Set `params.hideSitemap = true` if the sitemap is disabled. Keep a local `layouts/robots.txt` for custom rules. If you already publish `static/robots.txt`, leave Hugo's robots generator off.
- For a private site set `private = true` under `[params]` and add `sitemap` to the top-level `disableKinds` list. The shared templates emit `noindex, nofollow`, disallow crawling and skip the guide. Protect confidential pages with access controls. Blocking crawlers alone does not remove URLs already indexed: use search-engine removal tools, or allow crawling of non-confidential pages while serving `noindex`. Check local overrides separately.
- Build previews with `hugo --environment preview`. The theme leaves the noindex tags readable and omits the guide and sitemap link. Deploy from a clean output directory so old files cannot survive a configuration change. For live editing, run `hugo server --disableFastRender` to rebuild the guide and sitemap when content changes.

After building, check `public/robots.txt`, `public/llms.txt` and language paths such as `public/en/llms.txt`. Follow the links to confirm that each page describes the offer in the expected language.

### Add a service

Start with a visible description of the service, who it helps, terms and a booking link. Create a dedicated page when customers need enough detail to justify one. Set `service: true` in that page's front matter and append this optional snippet to the project's `layouts/partials/custom-script-head.html`. Keep any existing code in that file.

```go-html-template
{{ if and .IsPage .Params.service .Description }}
  {{ $service := dict
    "@context" "https://schema.org"
    "@type" "Service"
    "name" .Title
    "description" .Description
    "url" .Permalink
    "provider" (dict "@type" "Organization" "@id" (partial "seo/json-ld/_business-id.html" .) "name" site.Title)
  }}
  <script type="application/ld+json">{{ $service | jsonify | safeJS }}</script>
{{ end }}
```

Use this example when the homepage identifies the provider. If your site already emits Service data, keep just one implementation. For accommodation or events, use the same extension point with fields specific to the visible listing.

### Available schemas

| Schema | When rendered | Configuration |
|--------|--------------|---------------|
| `Organization` | Homepage only, when the site has org data (logo, contact info, address, social profile, or founder) | `title`, `baseURL` and relevant `[params]` |
| `WebSite` | Homepage only, when `title` and `baseURL` are set | `title`, `baseURL`, optional `params.description` |
| `LocalBusiness` | Homepage only, when `[params.schema].localBusiness = true` and a public address is set in the default template | `params.schema.localBusiness = true` + contact/business data |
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
  author_type = "Person"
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

For Article and BlogPosting schema, a page-level `author` takes precedence over `params.author`. Set that author's `author_type` and `author_url` on the same page; site-level author details are used only when the page has no author. Authors default to `Person`. Set `author_type = "Organization"` for an organization. If neither page nor site has an author, the site's organization is used as the author.

#### BlogPosting

Blog posts get `BlogPosting` automatically when they are in the section defined as `blog_section` and have a `description` or enough content to generate a `summary`.

```toml
[params]
  blog_section = "blog"
```

#### Product

Product pages only get `Product` when they are in the section defined as `product_section` and the page actually contains product data or explicitly opts in.

Product list entries use the same product data as their detail pages. Pages without product data remain WebPage entries. One price is emitted as `Offer`, multiple prices as `AggregateOffer`, and no prices means offers are omitted.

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
  brand: "Example Studio"
  priceValidUntil: "2027-12-31"
  prices:
    - price: "5000"
    - price: "9000"
aggregateRating:
  ratingValue: "4.9"
  reviewCount: "12"
---
```

Use the actual product brand. Older versions assumed the site name. Set `product_info.brand` explicitly to keep it. Set `params.currency` if prices use a currency other than NOK. Enter amounts without currency symbols or thousands separators. One price produces an `Offer`, multiple offers produce an `AggregateOffer`, and an empty list omits pricing. Only include offers and reviews customers can see. Model distinct variants separately.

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

### Writing content in consuming projects

Read and apply [writing-content.md](writing-content.md) before writing, rewriting or translating any reader-facing content in the theme or a consuming project. It covers page copy, UI text, image text and SEO text across Markdown, front matter, translations and templates. Review the complete page using its checklist before delivery.

Add this instruction to the consuming project's `.github/copilot-instructions.md` and, if it uses other agents, its root `AGENTS.md`:

```text
Før du skriver, omskriver eller oversetter leservendt innhold, les og følg
themes/balevikit-tailwindcss-hugo-theme/writing-content.md. Dette gjelder
alt innhold, inkludert UI- og SEO-tekst. Bruk kvalitetssjekklisten på hele
siden før levering.
```

Keep the principles in the theme; reference them rather than copying them. Do not rely on instructions inside the submodule being loaded automatically by a consuming project's tools.

### Verification in theme and consuming projects

- Do not write or keep automated tests of any kind in the theme, exampleSite or consuming Hugo projects. This includes test files, fixtures, scripts, self-tests and test frameworks.
- Keep Hugo production builds and production validation intact. A successful build does not establish visual correctness.
- The user checks UI changes manually in a browser. Use browser tools only when the user asks.
- Explain what the user should check, including relevant pages, viewport widths, actions and expected results. Include keyboard/focus, zoom, no-JavaScript behavior and contrast where the change affects them.
- Report builds, source inspection and actual browser verification separately. Never claim checks that were not performed.

Add this instruction to the consuming project's `.github/copilot-instructions.md` and root `AGENTS.md`, alongside the writing-content instruction:

```text
Ikke skriv eller behold automatiserte tester, testskript, selvtester eller
testrigger i dette Hugo-prosjektet eller temaet. Behold Hugo-bygg og
produksjonsvalidering. Jeg sjekker UI-endringer manuelt i nettleser; bruk
nettleserverktøy bare når jeg ber om det. Oppgi relevante sider,
skjermbredder, handlinger og forventede resultater for min kontroll. Følg
også verifiseringsreglene i themes/balevikit-tailwindcss-hugo-theme/AGENTS.md.
```

## Custom templates

The theme owns `layouts/_default/baseof.html`. Your project should not create its own `baseof.html`.

Use the same container edges for header, section surfaces and footer. Let grids,
frames and media fill the available container width; keep long text readable
inside those surfaces rather than narrowing the whole section. Use balanced
columns for related content and stack them in reading order on mobile. Default
home/page/single templates use a full-width framed surface; prose text blocks
are centered at a maximum of 48rem while media can fill the surface.

When you need a local template, it should only define the `main` block:


```go-html-template
{{ define "main" }}
<section class="bg-white text-gray-900">
  <div class="container">
    <h1 class="mt-0 mb-6">
      Hello world
    </h1>
    <p class="text-lg">
      This content is rendered inside the theme's base layout.
    </p>
  </div>
</section>
{{ end }}
```

For example, to override the homepage create `layouts/_default/home.html`:

```go-html-template
{{ define "main" }}
<section class="bg-white text-gray-900">
  <div class="container">
    <h1 class="mt-0 mb-6">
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
