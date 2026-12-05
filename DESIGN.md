# Felles ramme, eget innhold

Temaet gir Balevik IT-nettsidene en gjenkjennelig ramme uten å gjøre dem like. Referansen er det rolige, personlige og jordnære uttrykket i Balestrand og Balevik IT: tydelig tekst, ekte bilder og plass til innholdet. Header og footer er felles. Kundens innhold og forretningslogikk er ikke temakonfigurasjon.

## Formspråk

- Prioriter én tydelig oppgave om gangen. La overskrift, tekst og neste steg få luft.
- Bruk lesbar brødtekst, rolig overskriftsskala og moderat avrunding. Unngå tunge skygger og konkurrerende dekorasjon.
- Hold sammenlignbare kanter og avstander like. Bruk temaets container og Tailwinds eksisterende skala.
- Bruk ekte, relevante bilder med korrekt alternativtekst. Bilder er ikke obligatoriske i hver seksjon.
- Hover og fokus gir stabil tilbakemelding, ikke løft, skalering eller hopp. Respekter redusert bevegelse.
- Eyebrows, kort, full-bleed hero, mørke statement-seksjoner og vekslende bakgrunner er muligheter, ikke krav.

## 60–30–10 som komposisjon

`params.design` har tre valgfrie farger:

| Rolle | Bruk |
| --- | --- |
| `dominant` | Den store, rolige flaten: sidebakgrunn, header og tilhørende tekst. |
| `secondary` | Den samlende kontrastflaten: særlig footer. |
| `accent` | Sparsom fremheving: primærhandlinger, eksisterende primary-stiler og lesbare prose-lenker. |

60–30–10 beskriver visuell balanse, ikke en pikselkvote. En tekstside og en bildeside trenger ikke samme fordeling. Ikke legg til seksjoner for å oppnå prosentene.

Farger oppgis som `#RRGGBB`. Temaet beregner sRGB-kontrast, velger svart eller hvit tekst på dominant/secondary og avviser accent med mindre enn 4,5:1 mot hvit. Dette bevarer eksisterende knapper med hvit tekst. Prose-lenker får en målt lesbar farge og er alltid understreket. Fokus i header/footer bruker flatens tekstfarge uten redusert opasitet.

Dette er **ikke** en automatisk kontrastgaranti for alle kundekomponenter, bildeoverlegg, hover-varianter eller CSS-overstyringer. Kontroller deres faktiske bakgrunn, tekst, lenker og fokus separat. Uendrede komponenter med egne lyse flater skal beholde eksplisitte tekstfarger, særlig ved mørk dominant.

## Dybde i paletten

- Behold de tre rollene. Ekstra toner tilhører nettstedets `assets/css/custom.css`, ikke temakonfigurasjonen. Begrens paletten til tre roller, ett nøytralt tekstlag, 2–4 avledede toner og maks én signalfarge.
- Avled lyse tint og mørke skygger av egen grunnkulør, ikke nye, urelaterte farger. Bruk lyse toner på rolige seksjoner, mørke på tydelige band, mellomtoner på kanter og signal sparsomt som merket aksent. Header/footer bruker fortsatt bare de tre rollene.
- Hver egen mørk eller farget flate skal deklarere tekstfarge, også på overskrifter og lenker, og måles. Temaets globale overskriftsfarge kan ikke vite hvilken bakgrunn nettstedet legger under.
- Flere navn er ikke mer dybde: Sognefjords `--color-fjord-deep` dupliserer verdien til `secondary`; `signal` brukes bare til fokusring, ikke som innholdsflate. Ikke legg til duplikater eller ubrukte farger for å gjøre paletten større.

Norsk demo viser oppskriften med egne utilities, to avledede flater og én merket signalfarge. Det er innhold, ikke et nytt komponent- eller konfigurasjons-API.

## Fontvalg med reell fallback

- `sans`: operativsystemets UI-font med Segoe UI/sans-serif som fallback.
- `serif`: Georgia med Times New Roman/serif som fallback.
- `font_body` og `font_heading` velges uavhengig. Utelatte valg arver eksisterende fonttokens.
- Ingen ekstern fonttjeneste eller bestemt font er obligatorisk.
- Egen lokal font kan defineres med dokumenterte bruksrettigheter og `@font-face`/tokens i prosjektets `assets/css/custom.css`. Lever fontfilen og fallback; et fontnavn alene laster ingen ressurs.

Se README for eksakte tokens og presedens. Fontvalg alene skal ikke endre nettstedets eksisterende palett.

## Felles regler og kundens frihet

**Temaet eier:** base-layout, header, footer-ramme, container, grunnleggende typografi, bilde- og SEO-partials. Headeren bruker Hugo-menyen, valgfrie handlinger og faktiske sideoversettelser. Balestrands rolige, avrundede hover-flater er referansen: primary med 20 % opacity og uendret tekstfarge, ikke en heldekkende handlingsfarge. På desktop åpner en kompakt globusknapp helt til høyre språknavn i en dropdown. I kompakt header beholdes språkvelgeren helt til høyre så lenge den får plass sammen med handlingene og hamburgerikonet. Først når den ikke får plass, flyttes den samme språkvelgeren inn i mobilmenyen etter menyvalg og eventuelle flyttede handlinger. Der vises dropdownen i normal flyt, uten å klippes av menyens scrollområde. Med handlingsknapper sentreres menyvalgene mellom tittelen og knappene; uten handlinger høyrestilles menyen foran språkvelgeren. Når menyvalgene ikke får plass, vises hamburger med etiketten «Meny», og handlingsknappene beholdes i raden så lenge navn, knapper og kontroller får plass. Tittel/logo har alltid førsteprioritet og skal vises fullt, uten å krympes eller forkortes for å bevare kontrollene. I den gjenværende plassen er prioriteten handlinger, språk, så den synlige Meny-etiketten. Språkvalget flyttes bare inn i menyen hvis raden blir for trang. Hvis selv hamburgerikonet ikke får plass ved siden av fullt navn/logo, får kontrollene en egen rad. Et navn som er bredere enn skjermen, brytes over flere linjer uten å skjule tekst. Menyknappen har samme border som språkvelgeren. På smalere skjermer flyttes også handlingene inn i menyen; etiketten «Meny» fjernes bare hvis den ellers fortrenger de gjenværende kontrollene. Begge overgangene bygger på målt innhold, ikke faste skjermbredder. Nye knappikoner er inline SVG. Headeren er ikke en modal og låser ikke tastaturfokus. Uten JavaScript er navigasjon og handlinger synlige.

**Nettsiden eier:** tekst, bilder, menydata, kontaktdata, åpningstider, kundeseksjoner, booking og øvrig forretningslogikk. Footerens inntil tre kolonner kan blande enkle innholdstyper. En lokal partial kan fylle kolonneinnhold, men erstatter ikke footer-rammen.

Ikke kopier temaets base/header/footer lokalt. En eksisterende lokal override må vurderes ved integrasjon; bare oppdatering av submodulen gjør ikke at override-filen forsvinner. Bevar kundens reelle data og arbeidsflyt.

## Føringer for AI og vedlikehold

1. Les behov og eksisterende innhold før en visuell endring. Ikke gjør en generell redesign ved en temaintegrasjon.
2. Bruk konfigurasjon og eksisterende partials før ny markup. Lokale templates definerer bare `main`.
3. Ikke krev kort, hero, eyebrows eller effekter for å fylle en side. Forenkle når flere elementer konkurrerer.
4. Bruk Tailwind-utilities i templates og delte tokens i custom.css; ikke nye parallelle CSS-systemer.
5. Kontroller ekte output: bygg, faktisk generert CSS, 320 px, zoom, lange tekster, tastatur, fokus, Escape, resize og uten JavaScript.
6. Skill målt geometri/kontrast fra visuell og hjelpemiddelbasert vurdering. Ikke erklær sistnevnte kontrollert uten faktisk inspeksjon.

`exampleSite/` viser den virkelige rammen med fjord- og jordprofil, ulike fonter, 0/1/2 handlinger og 1/2/3 footer-kolonner. Det er et lite arbeidsverksted, ikke et nytt komponentrammeverk.
