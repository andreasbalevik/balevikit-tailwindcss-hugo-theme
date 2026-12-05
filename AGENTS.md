# AGENTS.md

Kort bruksguide for AI-agenter som jobber med `balevikit-tailwindcss-hugo-theme`.

- Visuell retning og kundens frihet: `DESIGN.md`
- Praksis: `.github/copilot-instruction.md`
- Full setup og dokumentasjon: `README.md`

## Hovedprinsipp

Theme er det som samler: header, footer, sidestruktur og gjenbrukbare partials (bilder, prose, SEO). Prosjektet henter strukturen fra theme og lager innholdet selv.

- Gjenbruk theme sine partials og layouts før du bygger lokalt
- Lokalt arbeid er innhold: content, prosjektspesifikke seksjoner og komponenter
- Ikke kopier eller gjenoppfinn det theme allerede dekker

## Slik bruker et prosjekt theme

Theme legges til som git-submodul i `themes/balevikit-tailwindcss-hugo-theme`.

### Prosjektet trenger

- `config.toml`/`hugo.toml` med `theme = 'balevikit-tailwindcss-hugo-theme'`, `[build]` (buildStats + cachebusters) og stats-mount fra `hugo_stats.json` til `assets/notwatching/hugo_stats.json`, samt lokal assets-mount (se README)
- `package.json` med `install`-skript som kjører `npm install` i theme-mappen, og `tailwindcss` + `@tailwindcss/cli` som devDependencies (Hugo kjører Tailwind-klienten fra prosjektets `node_modules`)
- `content/_index.md`

### Styling

- Enkle profilvalg i `params.design`: dominant, secondary, accent, font_body og font_heading. Se README for målt kontrast, fontvalg og presedens.
- Eksisterende tokens i `assets/css/custom.css` via `@theme` støttes fortsatt. Prosjektfilen vinner over temaets placeholder; eksplisitt designkonfig vinner for oppgitte egenskaper.
- Tailwind utility-klasser i templates; ikke egne CSS-klasser eller `<style>`-blokker.

### Lokale templates

- Lokale layouts definerer bare `{{ define "main" }}`. Theme eier `baseof.html`, header og footer.
- Ikke lag lokal `baseof.html`, header eller footer.

### Lokale partials

- Nye prosjektspesifikke partials under `layouts/partials/components/`.
- Overstyr en theme-partial ved å legge en fil med samme relative sti i prosjektets `layouts/partials/` (Hugo foretrekker prosjektet). Eksempler: `custom-script.html`, `seo/json-ld/_localbusiness.html`.
- Temaets `assets/js/theme.js` inneholder kun JS for temaets egne komponenter: mobilmeny, språkvelger og karusell. Ikke registrer samme kontroller i nettstedets JS.
- Nettstedsspesifikk JS (booking, filtre, egne gallerier, `<dialog>`) legges i nettstedets egen fil lastet via `custom-script.html`. Ikke overskriv `utils/js.html`. Headeren bruker `lg:` (1024 px), ikke innholdsmåling.

### SEO / structured data

- `[Params]` i `config.toml` driver JSON-LD (kontakt, adresse, social, `schema.localBusiness`).
- `blog_section` og `product_section` peker på prosjektets seksjoner for BlogPosting/Product.

### Verifisering

- Konsument: `hugo --minify` fra prosjektroten må bygge uten feil og generere faktisk utility-CSS.
- Temarepo: `npm ci`, `npm run dev`, `npm run build`. Demoen bruker ekte header/footer og kjøres fra exampleSite.
- Minste støttede Hugo-versjon er 0.160.1, verifisert med extended 0.160.1, Node 26.4.0 og Tailwind/CLI 4.2.2. Kontroller 320px, zoom, tastatur/fokus, uten JS og faktisk kontrast før utrulling.
