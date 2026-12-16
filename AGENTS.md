# AGENTS.md

Kort bruksguide for AI-agenter som jobber med `balevikit-tailwindcss-hugo-theme`.

- Visuell retning og kundens frihet: `DESIGN.md`
- Skrivestil og innholdsprinsipper: [writing-content.md](writing-content.md)
- Praksis: `.github/copilot-instruction.md`
- Full setup og dokumentasjon: `README.md`

## Hovedprinsipp

**Definer felles løsninger ett sted i temaet. Jo færre steder vi må endre, desto enklere er det å vedlikeholde nettstedene.**

Theme er det som samler: header, footer, seksjonsramme og gjenbrukbare partials (bilder, prose, SEO). Prosjektet henter strukturen fra theme og lager innholdet selv.

- Gjenbruk theme sine partials og layouts før du bygger lokalt
- Bruk `components/section.html` for delte seksjoner; se README for luftnivåer og palettbakgrunner
- Nye ikoner bruker `components/icon.html` (Heroicons Outline). Se DESIGN.md og README for bruk.
- Lokalt arbeid er innhold: content, prosjektspesifikke seksjoner og komponenter
- Ikke kopier eller gjenoppfinn det theme allerede dekker

## Slik bruker et prosjekt theme

Theme legges til som git-submodul i `themes/balevikit-tailwindcss-hugo-theme`.

### Prosjektet trenger

- `config.toml`/`hugo.toml` med `theme = 'balevikit-tailwindcss-hugo-theme'`, `[build]` (buildStats + cachebusters) og stats-mount fra `hugo_stats.json` til `assets/notwatching/hugo_stats.json`, samt lokal assets-mount (se README)
- `package.json` med `install`-skript som kjører `npm install` i theme-mappen, og `tailwindcss` + `@tailwindcss/cli` som devDependencies (Hugo kjører Tailwind-klienten fra prosjektets `node_modules`)
- `content/_index.md`
- Valfritt: Decap CMS-oppsett mot Netlify (Identity + Git Gateway), sjå `docs/decap-cms.md`

### Innhold

- Les og bruk `writing-content.md` før du skriver, omskriver eller oversetter alt leservendt innhold i temaet eller konsumentprosjektet, inkludert UI- og SEO-tekst. Prioriter naturlig språkflyt, lav lesemotstand og sammenheng mellom setningene. Bruk kvalitetssjekklisten på hele siden før levering.
- Ved oppsett av konsumentprosjekter: henvis til `themes/balevikit-tailwindcss-hugo-theme/writing-content.md` fra prosjektets egne Copilot-/agentinstruksjoner. Se README for teksten som skal legges inn; ikke kopier prinsippene.

### Styling

- Enkle profilvalg i `params.design`: dominant, surface, secondary, accent, font_body og font_heading. Se README for målt kontrast, fontvalg og presedens.
- WCAG 2.2 AA-kontrast gjelder alle nettsteder: minst 4,5:1 for normal tekst, 3:1 for stor tekst og 3:1 for nødvendige ikoner, kontrollgrenser og tilstandsmarkeringer. Mål faktisk bakgrunn også ved transparens, bilder, gradienter, hover og fokus; palettvalidering alene er ikke nok.
- Eksisterende tokens i `assets/css/custom.css` via `@theme` støttes fortsatt. Prosjektfilen vinner over temaets placeholder; eksplisitt designkonfig vinner for oppgitte egenskaper.
- Bruk Tailwinds normale teksttokens og standardklasser, Inter og felles relativ root på 112,5 % (18 px ved nettleserstandard 16 px). H1/H2/H3 er `text-4xl`/`text-3xl`/`text-2xl`, vekt 600; brødtekst er `text-base`, vekt 400 og linjehøyde 1.5 uansett headingnivå. Ingress er eksplisitt `text-lg font-normal`, ikke automatisk første avsnitt. Kort beholder kompakt visuell rolle uavhengig av semantisk headingnivå; footerens vekt 500 er et bevisst unntak. Markdown bruker felles prose-standard, ikke generell `prose-lg`. Ikke omdefiner teksttokens, gjeninnfør gamle tekstaliaser eller lag egne prosjektskalaer. Root skalerer også rem-layout; behold containerkontrakt og brytpunkter.
- Start med naturlig layout og standardklasser i Tailwind. Trenger du kompliserte uttrykk, vurder først om du kan forenkle oppsettet.
- Når standardklassene ikke dekker et felles behov, definer én Tailwind-klasse i temaet. Bruk `assets/css/custom.css` bare for reelle lokale unntak. Ikke kopier felles regler eller bruk `<style>` i malene.
- Ta utgangspunkt i temaets felles container, balanserte kolonner og sentrerte seksjonsoverskrifter. Tilpass bredde og justering til innholdet og etablert design som beskrevet i DESIGN.md, og hold lange tekstblokker lesbare.
- Kontroller at overskrifter, brødtekst og sekundær informasjon er lette å skille med størrelse, vekt og luft, ikke bare farge. Bruk semantiske overskriftsnivåer uavhengig av visuell størrelse.
- Gi hver seksjon ett tydelig fokus. Hold overskrift, tekst og tilhørende handling nærmere hverandre enn andre grupper og seksjoner. Tilpass luft til innholdet fremfor å bruke faste store marger. Se hele siden i sammenheng, og unngå at tett tekst eller for mange like sterke elementer gjør den tung å skanne.
- Velg hero, skjemaplassering og variasjon i seksjonsflater etter innhold og oppgave, ikke etter en tvungen mal. Se designprinsippene i `DESIGN.md`.

### Lokale templates

- Lokale layouts definerer bare `{{ define "main" }}`. Theme eier `baseof.html`, header og footer.
- Ikke lag lokal `baseof.html`, header eller footer.

### Lokale partials

- Nye prosjektspesifikke partials under `layouts/partials/components/`.
- Overstyr en theme-partial ved å legge en fil med samme relative sti i prosjektets `layouts/partials/` (Hugo foretrekker prosjektet). Eksempler: `custom-script.html`, `seo/json-ld/_localbusiness.html`.
- Temaets `assets/js/theme.js` inneholder kun JS for temaets egne komponenter: mobilmeny, språkvelger, synlighet for til-toppen-lenken og karusell. Ikke registrer samme kontroller i nettstedets JS.
- Nettstedsspesifikk JS (booking, filtre, egne gallerier, `<dialog>`) legges i nettstedets egen fil lastet via `custom-script.html`. Ikke overskriv `utils/js.html`. Headeren bruker `lg:` (1024 px), ikke innholdsmåling.

### SEO / structured data

- `[Params]` i `config.toml` driver JSON-LD (kontakt, adresse, social, `schema.localBusiness`).
- `blog_section` og `product_section` peker på prosjektets seksjoner for BlogPosting/Product.

### Verifisering

- Ikke skriv eller behold automatiserte tester av noe slag i temaet, exampleSite eller Hugo-prosjekter som bruker temaet. Dette gjelder også testfiler, testfixtures, testskript, selvtester og testrigger.
- Behold produksjonsvalidering, inkludert skjema-, URL- og kontrastvalidering. Hugo-bygg er ikke tester og skal fortsatt brukes.
- Konsument: `hugo --minify` fra prosjektroten må bygge uten feil og generere faktisk utility-CSS.
- Temarepo: `npm ci`, `npm run dev`, `npm run build`. Demoen bruker ekte header/footer og kjøres fra exampleSite.
- Brukeren verifiserer UI-endringer manuelt i nettleser. Bruk nettleserverktøy bare når brukeren ber om det.
- Oppgi hva brukeren bør kontrollere, med relevante sider, skjermbredder, handlinger og forventede resultater. Ta med tastatur/fokus, zoom, uten JS og kontrast der endringen berører dette.
- Skill bygg, kildekontroll og faktisk nettleserverifisering. Ikke påstå visuell godkjenning eller kontroller som ikke er utført.
- Ved oppsett av konsumentprosjekter: legg samme regel om ingen tester og nettleser-/manuell verifisering i prosjektets egne Copilot-/agentinstruksjoner, som vist i README.
- Minste støttede Hugo-versjon er 0.160.1, verifisert med extended 0.160.1, Node 26.4.0 og Tailwind/CLI 4.2.2.
