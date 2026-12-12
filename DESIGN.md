---
name: Balevik IT-tema
description: Felles ramme for Balevik IT-nettsidene. Palett, fonter og innhold settes per nettsted.
colors:
  primary: "oklch(0.37 0.07 213)"
  neutral-bg: "#ffffff"
  neutral-surface: "#f8fafc"
  neutral-ink: "#1f2c3d"
  neutral-secondary: "#1d3640"
  neutral-border: "#e5e7eb"
typography:
  display-lg:
    fontFamily: Inter
    fontSize: 3.25rem
    fontWeight: 500
    lineHeight: 1.1
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Inter
    fontSize: 2.375rem
    fontWeight: 500
    lineHeight: 1.2
    letterSpacing: -0.01em
  headline-md:
    fontFamily: Inter
    fontSize: 1.625rem
    fontWeight: 500
    lineHeight: 1.3
    letterSpacing: -0.005em
  title-lg:
    fontFamily: Inter
    fontSize: 1.5029rem
    fontWeight: 600
    lineHeight: 1.35
    letterSpacing: 0
  title-md:
    fontFamily: Inter
    fontSize: 1.3359rem
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  body-lg:
    fontFamily: Inter
    fontSize: 1.25rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  body-md:
    fontFamily: Inter
    fontSize: 1.125rem
    fontWeight: 400
    lineHeight: 1.6
    letterSpacing: 0
  label-lg:
    fontFamily: Inter
    fontSize: 1.0556rem
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: 0
  label-sm:
    fontFamily: Inter
    fontSize: 0.9383rem
    fontWeight: 400
    lineHeight: 1.4
    letterSpacing: 0.01em
rounded:
  sm: 0.25rem
  md: 0.375rem
  lg: 0.5rem
  full: 9999px
spacing:
  xs: 0.5rem
  sm: 1rem
  md: 2rem
  lg: 3rem
  section: 4rem
components: {}
---

# Felles ramme, eget innhold

[Designanalyse og prompt-guide (bilde)](docs/balevik-it-designreferanse.png) er en visuell referanse, ikke en mal som alle nettsteder skal kopiere.

Temaet gir Balevik IT-nettsidene et skandinavisk, moderne og tillitsskapende uttrykk med tydelig visuell struktur, god luft og gjennomtenkt bruk av bilder, farger og komponenter. Designet skal være profesjonelt, varmt og imøtekommende: verken sterilt eller overdekorert.

Balestrand og Leikanger Auto er referanser. Gjenbruk prinsippene, ikke kundenes seksjoner eller ordlyd. Felles header/footer, lesbar tekst og luft samler identiteten; kundens farger, fonter, bilder og innhold gjør nettstedet unikt.

**Hovedprinsipp:** La innholdet styre designet. Bruk visuelle virkemidler til å skape fokus, variasjon og naturlig progresjon gjennom siden.

## Teknisk spesifikasjon

Verdiene under er temaets standarder i `assets/css/styles.css`. Et nettsted overstyrer palett, fonter og enkeltroller i sin egen `custom.css`; det som står her, er rammen alt annet bygges på. Endres en verdi i koden, skal tabellen oppdateres i samme endring.

### Typeroller

Skalaen er bygd rundt 18 px brødtekst (`body-md`), uttrykt i `rem`. Display- og headline-rollene er medium (500); tittel-rollene og `label-lg` er 600. Velg en rolle, ikke en størrelse: vekt, leiing og sperring er en del av rolla.

| Rolle | rem | px ved 16 px rot | Vekt | Leiing |
| --- | --- | --- | --- | --- |
| `display-lg` | 3.25 | 52.0 | 500 | 1.1 |
| `display-lg-mobile` | 2.375 | 38.0 | 500 | 1.12 |
| `headline-lg` | 2.375 | 38.0 | 500 | 1.2 |
| `headline-lg-mobile` | 1.875 | 30.0 | 500 | 1.25 |
| `headline-md` | 1.625 | 26.0 | 500 | 1.3 |
| `title-lg` | 1.5029 | 24.0 | 600 | 1.35 |
| `title-md` | 1.3359 | 21.4 | 600 | 1.4 |
| `body-lg` | 1.25 | 20.0 | 400 | 1.6 |
| `body-md` | 1.125 | 18.0 | 400 | 1.6 |
| `label-lg` | 1.0556 | 16.9 | 600 | 1.4 |
| `label-sm` | 0.9383 | 15.0 | 400 | 1.4 |

Brødtekst er `body-md`. Mobilvariantene brukes der en stor overskrift ellers ville fylt hele skjermen; begge variantene er samme rolle, ikke to nivåer i hierarkiet.

### Farger

| `[params.design]` | CSS-variabel | Rolle |
| --- | --- | --- |
| `dominant` | `--color-dominant` / `--color-on-dominant` | Side- og headerflate |
| `surface` | `--color-surface` / `--color-on-surface` | Rolig seksjons- og kortflate |
| `secondary` | `--color-secondary` / `--color-on-secondary` | Kontrastflate, særlig footer |
| `accent` | `--color-accent` / `--color-on-accent` | Handlinger og aktive menylenker |

`--color-accent` peker på `--color-primary`. Standard primærfarge er muted fjordblå, `oklch(0.37 0.07 213)`, med minst 7:1 mot hvit. Forgrum på `dominant` og `surface` er `#1f2c3d` når kontrasten er minst 4,5:1, ellers beregnes svart eller hvit. På `secondary` velges alltid den av svart og hvit som gir best kontrast. Kontrast måles mot den faktiske flaten, også der et bilde eller en gradient ligger bak.

`--color-danger` (`#b91c1c`, 6,4:1 mot hvit) brukes bare til feiltilstand i skjema, aldri som dekor.

### Rom, bredde og avrunding

- Én yttercontainer: `max-width: 1280px`, `padding-inline` 20 px, fra 1024 px 32 px. `padding-block` 48 px, fra 1024 px 64 px og fra 1536 px 80 px. Header, innhold og footer deler den.
- Avstander følger Tailwinds 8 px-baserte skala.
- Avstand har bevisst to lag, og ingen ekstra tokens: *inni* tekst styrer typografi-pluginen med em-baserte margener (proporsjonalt med elementet), mens avstand *mellom* elementer i maler og komponenter bruker vanlige rem-utilities på samme skala. Containerens padding (over) er definert i `@utility container` og deles av header, innhold og footer. Et eget avstandssystem med tokens er vurdert og forkastet – em/rem-grunnlaget gir allerede proporsjonene, og ekstra tokens ville gitt vedlikehold og læringskostnad uten tilsvarende gevinst.
- Avrunding: `sm` 4 px, `md` 6 px, `lg` 8 px, `full` for runde handlinger.
- Dybde: `shadow-sm` på kort og bildefelt, `shadow-md` på listekort og `shadow-lg` bare på elementer som ligger oppå et bilde, som karusellknapper og hero-overlegg. Ingen løft, skalering eller hopp ved hover.

### Ikoner, mønster og bilder

- Ikoner er Heroicons Outline, 24 px med 1,5 px strek, hentet gjennom `components/icon.html`. Bare ikoner som finnes i `assets/icons/heroicons/` kan brukes; en ukjent navn stopper bygget. Et nytt ikon hentes fra Heroicons, men `stroke="#0F172A"` og `width`/`height` i kildefila byttes til `currentColor` og `viewBox` slik at `class` på partialen styrer farge og storrelse.
- Graph Paper-mønsteret ligger i `components/patterns/graph-paper.html`, brukes på utvalgte flater med omtrent 10 % opacity, aldri oppå fotografier eller skjema.
- Bilder går gjennom `components/images/image.html`, med varianter for hero (`components/hero/banner.html`) og karusell med fullskjerm (`components/images/carousel.html`). Alle bilder har påkrevd alt-tekst eller er merket dekorative.

### Komponenter

| Komponent | Partial | Merknad |
| --- | --- | --- |
| Header og navigasjon | `layout/header.html` | Hugo-meny, handlinger, språkvelger; bryter til mobilmeny under 1024 px |
| Footer | `layout/footer.html` | 1–3 kolonner med kontakt, lenker og åpningstider; `params.phone_sms` gjør telefonnummeret til en SMS-lenke |
| Til toppen | `components/to-top-button.html` | Fast knapp, vises av `theme.js`, holder seg utenfor hakk og hjemindikator |
| Prosa | `components/prose-content.html` | `prose max-w-none wrap-anywhere`; typografien ligger i `.prose` i `styles.css`, bredden settes av flaten rundt |
| Ikon | `components/icon.html` | Heroicons Outline, dekorative SVG-er skjules for hjelpemidler |
| Karusell | `components/images/carousel.html` | Fullskjerm i native `<dialog>`; `theme.js` eier fokus, scroll-lås og backdrop-klikk |
| Skjemafelt | `styles.css` (`.field`, `.field-input`, `.field-error`) | Stil berre; hvert nettsted eier felt, navn, action og valideringstekst |
| Mønster | `components/patterns/graph-paper.html` | Diskret tekstur på fremhevede flater |
| FAQ-accordion | `components/faq.html` | Tar `dict "items"` med `question`/`answer`; matcher FAQPage-skjemaet (`faq` i frontmatter) |
| Seksjonsoverskrift | `components/section-heading.html` | Eyebrow, tittel, divider og beskrivelse med valgfri sentrering |
| Byline | `components/byline.html` | Avatar, forfattar og publisert/sist-oppdatert-dato frå `page` |
| Sitatband | `components/statement-band.html` | Mørkt editorialt sitat med kjelde på `secondary`-flate |
| Prisformat | `components/format/price.html` | Grupperer heiltal i tusen med mellomrom (t.d. `1 500`) |
| JS-lastar | `utils/js-asset.html` | Fingertrykt `defer`-script for eit nettstads-eige JS-innslagspunkt (`dict "src"`) |

### Skjema

Temaet gir klasser, ikke komponenter: hvert nettsted eier feltene, navnene, `action` og valideringsteksten.

- `.field` er en `<div>` rundt etikett, felt og feilmelding.
- `.field-input` brukes på `input`, `select` og `textarea`.
- `.field-error` er den innebygde feilmeldingen. Rød tilstand krever `required` eller annen innebygd validering, fordi den henger på `:user-invalid`, som lèt urørte felt være i fred til brukeren har forlatt dem.
- Nettleserens egen boble er alltid tilgjengelig som fallback; skjules den, må feilen vises i `.field-error` i stedet.

### Bevegelse og sikre områder

- Bare farge- og opacity-overganger. Ingen innlastings- eller scrollanimasjoner i temaet, og redusert bevegelse respekteres.
- `viewport-fit=cover` er satt i `seo/meta.html`, og faste elementer holder seg innenfor `env(safe-area-inset-*)` slik at de ikke havner under hakk eller hjemindikator.

## Designprinsipper

Prinsippene gjelder temaets felles komponenter og nettsidene som bruker dem. Presentasjonsformene er valg ut fra innholdet, ikke en obligatorisk seksjonsmal. Den tekniske veiledningen nedenfor beskriver hvordan prinsippene brukes i temaet; dokumenterte mål er ikke en påstand om at alle eksisterende sider er kontrollert eller oppdatert.

### 1. Visuell identitet

- Bruk et rent, moderne uttrykk med skandinavisk enkelhet.
- Bruk store, tydelige overskrifter og lettlest brødtekst.
- Gi elementer og seksjoner god luft.
- Bruk moderate avrundinger, diskrete rammer og myke skygger der de gir funksjonell dybde.
- Hold paletten rolig med én tydelig aksentfarge.
- La naturlige bilder skape identitet og nærhet.
- Vær profesjonell uten å bli upersonlig.

### 2. Visuelt hierarki

Gjør det umiddelbart tydelig hva som er viktigst. Leseren skal forstå hovedinnholdet ved å skanne siden.

- Gi hovedbudskapet størst visuell vekt.
- Bruk størrelse, kontrast og luft til å lede oppmerksomheten.
- La sekundær informasjon være visuelt roligere.
- Begrens antall konkurrerende elementer, og gi innhold som hører sammen, plass til å puste.
- Gi hver seksjon ett tydelig fokus og gjør neste steg lett å finne.

### 3. Visuell rytme og variasjon

Velg presentasjonsform ut fra hva innholdet skal formidle.

| Innhold | Aktuell presentasjonsform |
| --- | --- |
| Hovedbudskap | Stor hero med tekst, bilde og handling |
| Tjenester og alternativer | Kort eller ryddig liste |
| Fremgangsmåte | Nummererte steg eller tidslinje |
| Fordeler | Kompakte punkter med ikoner |
| Referanser | Bilder og konkrete eksempler |
| Viktig informasjon | Fremhevet seksjon med rolig bakgrunn |
| Neste steg | Tydelig avslutning med handlingsknapp |

- Vurder hele siden etter at seksjoner legges til eller endres. Kontroller at naboseksjoner er tydelig adskilt, og juster bakgrunner, bokser og luft der innholdet ellers flyter sammen. La variasjonen støtte innholdet, ikke konkurrere om oppmerksomheten.
- Varier mellom åpne flater, bilder, kort og fremhevede seksjoner.
- Bruk bakgrunnsfarger til å markere naturlige overganger, ikke som et automatisk annenhver-seksjon-mønster.
- Når ulike seksjonsbakgrunner skaper rytme, bruk en svært diskret monokromatisk gradient på fargede seksjonsflater for å mykne uttrykket. Hold gradienten innenfor kundens fargepalett, slik at seksjonene fortsatt er tydelig adskilt og innholdet er i fokus.
- Kontroller kontrasten mellom tekst, handlinger og bakgrunnen gjennom hele gradienten, også der kontrasten er lavest. Gradient skal ikke være eneste måte å formidle informasjon eller tilstand på.
- Ikke bruk samme komponentmønster gjennom hele siden eller lange rekker med like kort.
- La noen seksjoner være enkle og andre mer visuelt fremtredende.
- Ikke introduser grafiske elementer uten en funksjon.

### 4. Farger og dybde

Bruk farger til å skape sammenheng, orientering og en behagelig opplevelse. Fordel den visuelle vekten omtrent slik:

- **60 %:** Lyse, nøytrale bakgrunner.
- **30 %:** Dempede sekundærfarger og seksjonsflater.
- **10 %:** Aksentfarge til handlinger og viktige detaljer.

Dette er visuell balanse, ikke en pikselkvote eller et krav om flere seksjoner.

Foretrukket utgangspunkt er mørk marineblå til overskrifter og kontrast, hvit og varme lyse gråtoner til hovedflater, dempede blåtoner til seksjoner og kort, og naturlige toner inspirert av fjord, fjell og landskap. Kundens etablerte profil styrer den konkrete paletten.

Skap dybde med subtile fargeforskjeller, lagdeling og diskrete skygger fremfor sterke kontraster og dekorative effekter. Behold lesbar kontrast også på dempede flater.

### 5. Bilder og grafiske elementer

Bilder skal støtte historien og gi siden en tydelig identitet.

- Foretrekk autentiske bilder fremfor generiske stockfoto.
- Bruk miljøer, mennesker og detaljer som er relevante for virksomheten.
- La større bilder gi karakter og visuell variasjon.
- Velg utsnitt og komposisjon som gir plass til teksten.
- Bruk Heroicons Outline fra temaets `components/icon.html` for nye innholds- og handlingsikoner. Hold samme strektykkelse og stil; la tekst forklare betydningen.
- Bruk Hero Patterns bare på utvalgte fremhevede flater der en diskret tekstur støtter innholdet. Temaet tilbyr Graph Paper; bruk omtrent 10 % opacity, behold lesbar kontrast og ikke legg mønster oppå fotografier eller skjema.
- Ikoner og mønstre leveres lokalt som SVG uten JavaScript eller eksterne forespørsler. Dekorative SVG-er skjules for hjelpemidler. Behold synlig kreditering for Hero Patterns, som beskrevet i README.
- Bruk illustrasjoner til å forklare eller tilføre verdi, ikke til å fylle plass.
- Ikke bruk bilder der tekst alene formidler budskapet bedre.

### 6. Layout og komponenter

Bruk et konsekvent designsystem med fleksibel komposisjon.

- Normal målsetting for innholdsbredde er 1100–1200 px; tilpass til innholdet og temaets felles yttercontainer.
- Bruk tydelig typografisk hierarki og romslig vertikal avstand mellom seksjoner.
- Når kort er riktig presentasjonsform, bruk moderate avrundinger og diskret kant eller skygge.
- Bruk et konsekvent avstandssystem, for eksempel 8 px-baserte steg, gjennom temaets eksisterende avstandsskala. Gi sammenlignbare elementer lik avstand, og juster felles kanter og tekstlinjer mot hverandre.
- Bruk som utgangspunkt lik luft over og under, og likt innrykk på høyre og venstre side. Bruk lik innvendig padding på alle sider når innholdet trenger en jevn ramme. Behold forskjeller som støtter hierarkiet eller en etablert variant.
- Hold tekstlinjene korte og begrens bredden på lange tekstblokker, ikke nødvendigvis hele seksjonsflaten.
- Tilpass oppsettet til mobil, nettbrett og desktop.
- Ikke gjør alle seksjoner like brede, høye eller visuelt tunge. Tilpass komposisjonen til innholdet innenfor den felles rammen.

Temaets nåværende yttercontainer har `max-width: 1280px` med sideinnrykk. Målsettingen ovenfor endrer ikke denne CSS-verdien; eventuelle breddeendringer må holde header, innhold og footer samordnet.

### 7. Innhold og visuell sammenheng

Design og tekst skal utvikles som én helhet.

- Start med brukerens viktigste behov og presenter ett tema om gangen.
- Ta utgangspunkt i avtalt struktur og eksisterende brukerflyt. Bevar etablerte designvalg ved mindre endringer, og gjør redesign bare når det er bestilt. Ikke legg til eller fjern innhold og funksjoner bare for å endre uttrykket.
- La hver seksjon tilføre ny informasjon.
- Unngå å gjenta budskap eller salgsargumenter.
- Varier overskrifter og formuleringer naturlig.
- Skap trygghet gjennom konkret informasjon, ikke tomme løfter.
- Gi hvert handlingsvalg en tydelig hensikt.
- Ikke lag en seksjon bare for å fylle ut designet.

### 8. Navigasjon og handling

Gjør det enkelt å forstå hvor man er og hva man kan gjøre videre.

- Hold navigasjonen enkel og oversiktlig.
- Bruk tydelige og beskrivende handlingsknapper.
- Fremhev én primær handling; la andre valg være visuelt roligere.
- Plasser handlinger der de naturlig følger av innholdet.
- Unngå konkurrerende oppfordringer.
- Sørg for god kontrast, synlig tastaturfokus og tilgjengelige interaksjoner.

### 9. Mobil og universell utforming

Design for både små og store skjermer fra starten. **WCAG 2.2 AA er kvalitetsmålet**, ikke en automatisk garanti fra temaet.

- Bevar innholdshierarkiet på mobil.
- Unngå trange kort og lange, uoppdelte tekstblokker.
- Sørg for lesbar tekst og tilstrekkelige trykkflater.
- Bruk semantiske overskrifter og logisk leserekkefølge.
- Ikke la viktig informasjon være avhengig av bilder eller animasjoner.
- Bruk korrekte alternativtekster og respekter redusert bevegelse.

### 10. Kvalitetskontroll

Vurder hele siden før designet ferdigstilles. Ved visuelle endringer, mål sammenlignbare avstander, kanter og padding i nettleseren, og angi konkrete avvik når elementer som bør samsvare, ikke gjør det.

1. Har siden en tydelig visuell og innholdsmessig rød tråd?
2. Er det umiddelbart klart hva virksomheten tilbyr?
3. Har hver seksjon en egen hensikt?
4. Skaper layouten naturlig variasjon uten visuell støy?
5. Understøtter bilder, farger og komponenter innholdet?
6. Føles designet profesjonelt, vennlig og troverdig?
7. Er det lett å skanne, forstå og handle?
8. Er opplevelsen like gjennomtenkt på mobil?

**Sluttresultat:** En nettside med tydelig identitet, behagelig visuell rytme og sammenhengende innhold. Den skal være interessant å utforske, enkel å forstå og trygg å bruke.

**Designprinsipp: Skap variasjon i presentasjonen, ikke i kvaliteten eller identiteten.**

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

## Bredde og komposisjon

- Header, seksjonsinnhold og footer følger samme container og sideinnrykk.
- La som utgangspunkt hovedflater, rammer, bildefelt og grid bruke den tilgjengelige containerbredden som felles ramme. Varier komposisjonen inni rammen; velg en smalere flate når innholdet eller et etablert design trenger det.
- Bruk balanserte kolonner for likeverdige innholdsdeler, og la dem stables i leserekkefølge på mobil. Sentrerte seksjonsoverskrifter og venstrejustert brødtekst er et utgangspunkt; tilpass justeringen til innholdet og den etablerte komposisjonen.
- Varier mellom åpne kolonner, sammenhengende innrammede flater og relevante bilder. Ikke fyll tomrom med dekorasjon eller oppdiktet innhold.
- Lange tekstblokker har en sentrert lesekolonne på maksimalt 48rem inne i fullbreddeflaten. Prose-bilder og tabeller kan bruke hele bredden.
- Standardsider bruker en fullbredde, innrammet artikkelflate med luft rundt innholdet. Prosjektspesifikke seksjoner tar utgangspunkt i samme ramme, men kan tilpasses innholdet.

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
2. **Rolig flate** – `surface`: utvalgte seksjoner, kort og innholdsbokser for dybde. Bruk `bg-surface text-on-surface`.
3. **Kontrastflate** – `secondary`: footer og eventuelle mørke kontrastseksjoner. De dempede seksjonsflatene og sekundærfargene utgjør samlet omtrent 30 % av den visuelle vekten; mørke flater skal ikke alene fylle denne andelen.
4. **Handling (10 %)** – `accent`: knapper, aktive menylenker og prosa-lenker; minst 4,5:1 mot hvit.
5. **Valgfri detalj** – én støttefarge brukt sparsomt i nettstedets `custom.css` (badges, detaljer), aldri brødtekst.

**Fargeharmoni:**

- **Standard:** Bruk en monokromatisk eller dempet analog palett rundt kundens primærfarge. `dominant`, `surface` og `secondary` holder samme fargetemperatur: lyse tints til `dominant`/`surface` og en mørk shade til `secondary`.
- **Trenger kunden tydeligere kontrast?** Hold `dominant`, `surface` og `secondary` i en rolig, nøytral eller monokromatisk familie, og bruk komplementærfargen kun på `accent` (minst 4,5:1 mot hvit).
- **Unngå** mettede komplementærfarger og triadiske/tetradiske paletter på store bakgrunnsflater.

60–30–10 er visuell balanse, ikke en pikselkvote. Ikke lag seksjoner for å fylle en prosent. Språk og profil er uavhengige valg; demoens oversettelser viser bare ulike alternativer.

Farger bruker `#RRGGBB`. Temaet bruker `#1f2c3d` på dominant/surface når kontrasten er minst 4,5:1, ellers beregnes svart/hvit forgrunn. På secondary brukes alltid den av svart eller hvit som gir best kontrast og krever minst 4,5:1 mellom accent og hvit for primærhandlinger. Prose-lenker er understreket og bruker accent når den er lesbar mot dominant, ellers flatens forgrunn.

Dette er ikke en kontrastgaranti for bildeoverlegg, lokale komponenter eller footerens tonede ikonfliser. Mål tekst, ikoner og fokus mot den faktiske flaten. Egne flater må ha eksplisitt tekstfarge, også på overskrifter.

`sans` bruker selvhostet Inter med systemfont som fallback; `serif` bruker Georgia/Times New Roman. Standard brødtekst er 1.125rem (18px ved 16px rotstørrelse), vekt 400, linjehøyde 1.6 og farge `#1f2c3d`. Typerollene bruker `rem` i ein roleg skala rundt brødteksten. Overskrifter og handlinger kan bruke sterkere vekt for hierarki. Ingen ekstern fonttjeneste er nødvendig. Eksisterende custom.css-tokens støttes; eksplisitte konfigverdier vinner bare for oppgitte egenskaper.

## Header, footer og JavaScript

- Headeren bruker Hugo-menyen, valgfrie primær-/sekundærhandlinger og faktiske sideoversettelser i en native språkvelger.
- Under 1024 px (`lg:`) toggles meny og handlinger sammen. Fra 1024 px er de synlige og kan brytes over flere linjer. Ingen måle-JS, DOM-flytting eller fast høyde.
- Med JS: menyknapp, `aria-expanded`, Escape med fokusretur og lukking ved klikk/fokus utenfor. Uten JS: synlig navigasjon og handlinger, skjult menyknapp. Headeren er ikke en modal.
- Footer har 1–3 enkle kolonner med tekst, kontakt, lenker, sosiale ikoner og åpningstider. En lokal partial kan fylle kolonneinnhold, ikke erstatte rammen. Krediteringen er språktilpasset.
- `assets/js/theme.js` inneholder kun JS som er del av temaet: mobilmeny, språkvelger, synlighet for til-toppen-lenken og temaets karusell med fullskjerm (`components/images/carousel.html`). Ikke initialiser samme kontroller i nettstedets JS.
- Nettstedsspesifikk JS (booking-modaler, filtre, egne gallerier, native `<dialog>`) skilles ut i nettstedets egen fil, for eksempel `assets/js/site.js`, lastet via `layouts/partials/custom-script.html`. Ikke overskriv `layouts/partials/utils/js.html` og ikke legg nettstedslogikk i `theme.js`.

## AI og vedlikehold

1. Les behov og eksisterende innhold. Ikke redesign kunden ved integrasjon.
2. Gjenbruk temaets partials før ny markup; legg bare kundespesifikt innhold lokalt.
3. Bruk Tailwind-utilities, ikke et nytt designsystem eller nye konfiglag.
4. Ikke skriv eller behold automatiserte tester, testskript eller testrigger i temaet eller konsumentprosjektene. Behold produksjonsvalidering og bygg med `npm run build`.
5. Verifiser UI-endringer i en faktisk nettleser: berørte brukerflyter, mobil og desktop, tastatur, fokus, zoom, uten JS og kontrast der det er relevant. Hvis du ikke kan gjøre kontrollen selv, be brukeren sjekke manuelt med konkrete sider, skjermbredder og handlinger. Ikke bygg en kompatibilitetsmatrise for vanlig innholdsarbeid.
6. Skill bygg og kildekontroll fra faktisk visuell/hjelpemiddelbasert godkjenning. Ikke påstå kontroller du ikke har utført.

`exampleSite/` viser ekte header/footer, palett-/fontvalg og lesbar prosa, delt i tre menypunkter: **Innhold** (tekst, hierarki og løsningsmønstre samlet på én side), **Komponenter** (komponentbibliotek: kun komponenter brukt på minst to sider i løsningene, hver navngitt og vist i ramme; hero/image er sidens egen `h1`) og **Bilder** (preset, egendefinerte størrelser, bredder, karusell og brytpunkter). Det er et lite arbeidsverksted, ikke et komponentrammeverk.
