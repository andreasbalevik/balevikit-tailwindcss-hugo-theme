# Felles ramme, eget innhold

Temaet gir Balevik IT-nettsidene et rolig, tydelig og personlig uttrykk, med Balestrand og Leikanger Auto som referanser. Gjenbruk prinsippene, ikke kundenes seksjoner eller ordlyd. Felles header/footer, lesbar tekst og luft samler identiteten; kundens farger, fonter, bilder og innhold gjør nettstedet unikt.

## Enkel oppstart

Bruk temaet som submodul og README-oppsettet for `package.json`, `hugo.toml` og `content/_index.md`. Start med standardprofilen. Lokale templates definerer bare `main`; ikke kopier base-layout, header eller footer.

## Formspråk

- Én tydelig oppgave om gangen. Gi overskrifter, tekst og neste steg luft.
- Bruk lesbar tekst, overskriftsvekt 500, moderat avrunding og Tailwinds vanlige størrelser/avstander. Hold lang tekst innenfor en lesbar kolonne.
- Bruk ekte, relevante bilder og korrekte alternativtekster.
- Hover og fokus er stabile: ingen løft, skalering eller hopp. Respekter redusert bevegelse.
- Kort, hero, eyebrows og vekslende bakgrunner er ikke obligatoriske.

## 60–30–10 og fonter

`[params.design]` har bare fem valgfrie nøkler:

| Nøkkel | Bruk |
| --- | --- |
| `dominant` | Rolig side-/headerflate. |
| `secondary` | Samlende kontrastflate, særlig footer. |
| `accent` | Sparsom fremheving og primærhandlinger. |
| `font_body` | `sans` eller `serif` for brødtekst. |
| `font_heading` | `sans` eller `serif` for overskrifter. |

60–30–10 er visuell balanse, ikke en pikselkvote. Ikke lag seksjoner for å fylle en prosent. Språk og profil er uavhengige valg; demoens oversettelser viser bare ulike alternativer.

Farger bruker `#RRGGBB`. Temaet beregner svart/hvit forgrunn på dominant/secondary og krever minst 4,5:1 mellom accent og hvit for primærhandlinger. Prose-lenker er understreket og bruker accent når den er lesbar mot dominant, ellers flatens forgrunn.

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
