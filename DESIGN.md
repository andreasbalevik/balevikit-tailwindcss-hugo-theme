# Felles ramme, eget innhold

Temaet gir Balevik IT-nettsidene et rolig, tydelig og personlig uttrykk, med Balestrand og Leikanger Auto som referanser. Gjenbruk prinsippene, ikke kundenes seksjoner eller ordlyd. Felles header/footer, lesbar tekst og luft samler identiteten; kundens farger, fonter, bilder og innhold gjør nettstedet unikt.

## Før du starter: still noen få spørsmål

Avklar virksomheten før du velger palett og uttrykk:

1. Hva slags virksomhet er dette, og hva skiller den fra andre?
2. Hvem er kundene, og hvilken tone skal siden ha (rolig og faglig, varm og personlig, eller praktisk og rett på sak)?
3. Hva er det viktigste en besøkende skal gjøre (bestille time, ta kontakt, lese priser)?
4. Finnes det allerede en logo, primærfarge eller ekte bilder å bygge paletten og uttrykket rundt?

Svarene styrer fargetemperatur, fonter og hvilke handlinger som får plass i headeren.

## Enkel oppstart

Bruk temaet som submodul og README-oppsettet for `package.json`, `hugo.toml` og `content/_index.md`. Start med standardprofilen. Lokale templates definerer bare `main`; ikke kopier base-layout, header eller footer.

## Formspråk

- Én tydelig oppgave om gangen. Gi overskrifter, tekst og neste steg luft.
- Bruk lesbar tekst, dei namngjevne typerollane (Display/Headline/Title/Body/Label, sjå `assets/css/styles.css`) og moderat avrunding. Rollane ber storleik, vekt og leiing saman; vel ein rolle i staden for ein storleik. Hold lang tekst innanfor ein lesbar kolonne.
- Bruk ekte, relevante bilder og korrekte alternativtekster.
- Hover og fokus er stabile: ingen løft, skalering eller hopp. Respekter redusert bevegelse.
- Kort, hero, eyebrows og vekslende bakgrunner er ikke obligatoriske.

## 60–30–10 og fonter

`[params.design]` har bare seks valgfrie nøkler:

| Nøkkel | Bruk |
| --- | --- |
| `dominant` | Rolig side-/headerflate. |
| `surface` | Rolig seksjons-/kortflate for dybde. |
| `secondary` | Samlende kontrastflate, særlig footer. |
| `accent` | Sparsom fremheving og primærhandlinger. |
| `font_body` | `sans` eller `serif` for brødtekst. |
| `font_heading` | `sans` eller `serif` for overskrifter. |

### Palett og lag

Velg 3–5 harmoniske farger (for eksempel fra Coolors eller Color Hunt) og fordel dem i lag:

1. **Lysest (60 %)** – `dominant`: sidebakgrunn og header.
2. **Rolig flate** – `surface`: annenhver seksjon, kort og innholdsbokser for dybde. Bruk `bg-surface text-on-surface`.
3. **Mørkest (30 %)** – `secondary`: footer og mørke kontrastseksjoner.
4. **Handling (10 %)** – `accent`: knapper, aktive menylenker og prosa-lenker; minst 4,5:1 mot hvit.
5. **Valgfri detalj** – én støttefarge brukt sparsomt i nettstedets `custom.css` (badges, detaljer), aldri brødtekst.

**Fargeharmoni:**

- **Standard:** Bruk en monokromatisk eller dempet analog palett rundt kundens primærfarge. `dominant`, `surface` og `secondary` holder samme fargetemperatur: lyse tints til `dominant`/`surface` og en mørk shade til `secondary`.
- **Trenger kunden tydeligere kontrast?** Hold `dominant`, `surface` og `secondary` i en rolig, nøytral eller monokromatisk familie, og bruk komplementærfargen kun på `accent` (minst 4,5:1 mot hvit).
- **Unngå** mettede komplementærfarger og triadiske/tetradiske paletter på store bakgrunnsflater.

60–30–10 er visuell balanse, ikke en pikselkvote. Ikke lag seksjoner for å fylle en prosent. Språk og profil er uavhengige valg; demoens oversettelser viser bare ulike alternativer.

Farger bruker `#RRGGBB`. Temaet beregner svart/hvit forgrunn på dominant/surface/secondary og krever minst 4,5:1 mellom accent og hvit for primærhandlinger. Prose-lenker er understreket og bruker accent når den er lesbar mot dominant, ellers flatens forgrunn.

Dette er ikke en kontrastgaranti for bildeoverlegg, lokale komponenter eller footerens tonede ikonfliser. Mål tekst, ikoner og fokus mot den faktiske flaten. Egne flater må ha eksplisitt tekstfarge, også på overskrifter.

`sans` bruker Inter hvis installert lokalt, ellers systemfont; `serif` bruker Georgia/Times New Roman. Ingen ekstern fonttjeneste er nødvendig. Eksisterende custom.css-tokens støttes; eksplisitte konfigverdier vinner bare for oppgitte egenskaper. En lokal font krever fontfil, bruksrettigheter og fallback.

## Header, footer og JavaScript

- Headeren bruker Hugo-menyen, valgfrie primær-/sekundærhandlinger og faktiske sideoversettelser i en native språkvelger.
- Under 1024 px (`lg:`) toggles meny og handlinger sammen. Fra 1024 px er de synlige og kan brytes over flere linjer. Ingen måle-JS, DOM-flytting eller fast høyde.
- Med JS: menyknapp, `aria-expanded`, Escape med fokusretur og lukking ved klikk/fokus utenfor. Uten JS: synlig navigasjon og handlinger, skjult menyknapp. Headeren er ikke en modal.
- Footer har 1–3 enkle kolonner med tekst, kontakt, lenker, sosiale ikoner og åpningstider. En lokal partial kan fylle kolonneinnhold, ikke erstatte rammen. Krediteringen er språktilpasset.
- `assets/js/theme.js` inneholder kun JS som er del av temaet: mobilmeny, språkvelger og temaets karusell med fullskjerm (`components/images/carousel.html`). Ikke initialiser samme kontroller i nettstedets JS.
- Nettstedsspesifikk JS (booking-modaler, filtre, egne gallerier, native `<dialog>`) skilles ut i nettstedets egen fil, for eksempel `assets/js/site.js`, lastet via `layouts/partials/custom-script.html`. Ikke overskriv `layouts/partials/utils/js.html` og ikke legg nettstedslogikk i `theme.js`.

## AI og vedlikehold

1. Les behov og eksisterende innhold. Ikke redesign kunden ved integrasjon.
2. Gjenbruk temaets partials før ny markup; legg bare kundespesifikt innhold lokalt.
3. Bruk Tailwind-utilities, ikke et nytt designsystem eller nye konfiglag.
4. Bygg med `npm run build`. Kontroller berørte brukerflyter, mobil, tastatur, fokus, uten JS og faktisk kontrast før utrulling. Ikke bygg en kompatibilitetsmatrise for vanlig innholdsarbeid.
5. Skill målte kontroller fra visuell/hjelpemiddelbasert godkjenning. Ikke påstå kontroller du ikke har utført.

`exampleSite/` viser ekte header/footer, palett-/fontvalg, lesbar prosa og eksisterende bildepartials. Det er et lite arbeidsverksted, ikke et komponentrammeverk.
