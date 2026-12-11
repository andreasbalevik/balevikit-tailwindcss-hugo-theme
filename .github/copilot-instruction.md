# Balevik IT theme

Bruk `DESIGN.md` for visuell retning, [writing-content.md](../writing-content.md) for skrivestil og innholdsprinsipper, `AGENTS.md` for arbeidsdeling og `README.md` for oppsett og komponentbruk.

## Skrivestil og innhold

- Les og bruk `writing-content.md` før du skriver, omskriver eller oversetter alt leservendt innhold i temaet eller et prosjekt som bruker det. Det gjelder også overskrifter, navigasjon, knapper, skjema- og feilmeldinger, alternativtekster og SEO-tekst, uansett filtype.
- Prioriter naturlig språkflyt, lav lesemotstand og sammenheng mellom setningene slik `writing-content.md` beskriver. Følg prinsippene og les hele siden samlet med kvalitetssjekklisten før levering.
- Ved oppsett av et konsumentprosjekt: legg en henvisning til `themes/balevikit-tailwindcss-hugo-theme/writing-content.md` i prosjektets egne Copilot-/agentinstruksjoner, som beskrevet i README. Ikke kopier prinsippene inn i prosjektet.

## Felles uttrykk, kundens innhold

- Rolig, tydelig, personlig og jordnært, med Balestrand og Leikanger Auto som referanser.
- Felles header/footer og lesbar typografi; kundens tekst, bilder, palett og fonter gir særpreg.
- Ikke krev kort, hero, eyebrows eller dekorasjon. Én tydelig oppgave om gangen.
- Bruk ekte bilder, moderate avrundinger, stabile hover-/fokustilstander og Tailwinds eksisterende avstander.
- Bruk temaets Heroicons Outline-partial for nye innholds- og handlingsikoner. Hero Patterns er et valgfritt, diskret virkemiddel på fremhevede flater, ikke et bakgrunnsmønster på hele siden. Følg DESIGN.md og README; behold synlig mønsterkreditering.

## Oppsett og eierskap

- Minimum: theme-submodul, `hugo.toml`, `package.json` og `content/_index.md` som i README.
- Temaet eier base-layout, header/footer, bilde-/prose-/SEO-partials og felles UI-JS.
- Lokale layouts definerer bare `main`. Ikke kopier header/footer eller registrer temaets kontroller i parallelle JS-filer.
- Headeren bruker `lg:` (1024 px), ikke måling eller flytting av DOM-elementer.
- Kundespesifikke seksjoner, booking og forretningslogikk blir i nettstedet. Ikke legg dem i temakonfigurasjonen.

## Styling

- `[params.design]`: bare `dominant`, `secondary`, `accent`, `font_body`, `font_heading`. Fonter er `sans`/`serif`; alle valg er valgfrie.
- 60–30–10 er komposisjon, ikke kvote. Ingen ekstraroller eller separate designsystemer.
- Eksplisitte konfigegenskaper vinner over custom.css; utelatte egenskaper arver. Fontvalg alene endrer ikke paletten.
- Bruk Tailwind-utilities i templates. custom.css er for eksisterende tokens/lisensierte lokale fonter, ikke nye parallelle CSS-klasser eller `<style>`-blokker.
- Bruk temaets typeroller: Major Second 1.125, 19px grunntekst i rem, Inter 500 og linjehøyde 1.6. Bruk `text-display-lg-mobile lg:text-display-lg`, `text-headline-lg-mobile lg:text-headline-lg` og øvrige navngitte roller; ikke innfør en parallell størrelsesskala. Kundespesifikke avvik overstyres i prosjektets `assets/css/custom.css`, ikke i temaet. Behold semantisk hierarki og tilgjengelig kontrast.
- Render `.Content` med `components/prose-content.html`; hold h1 og UI utenfor prose.
- Nye flater må ha eksplisitt lesbar tekst. Mål lenker, ikoner og fokus mot faktisk bakgrunn; konfigvalidering dekker ikke bildeoverlegg og lokale komponenter.

## Levering

- Gjør bare bestilte endringer. Gjenbruk før nybygg og bevar kundedata/arbeidsflyt.
- Demo: `npm run dev`, `npm run build` fra temaroten. Konsument: `hugo --minify` fra prosjektroten.
- Ikke skriv eller behold automatiserte tester av noe slag i temaet, exampleSite eller konsumentprosjektene. Ikke legg til testfiler, testfixtures, testskript, selvtester eller testrigger. Behold Hugo-bygg og produksjonsvalidering.
- Verifiser UI-endringer i en faktisk nettleser på mobil og desktop, inkludert 320 px, tastatur/fokus, zoom, uten JS og kontrast der det er relevant. Bruk tilgjengelige nettleserverktøy uten å innføre en testrigg.
- Hvis du ikke kan verifisere i nettleser, be brukeren kontrollere manuelt og oppgi hvilke sider, skjermbredder, handlinger og forventede resultater som må sjekkes. Skill bygg, kildekontroll og faktisk visuell godkjenning; ikke påstå kontroller du ikke har utført.
- Ved oppsett av et konsumentprosjekt: legg disse verifiseringsreglene i prosjektets egne Copilot-/agentinstruksjoner, som vist i README. Ikke gjeninnfør generator eller kompatibilitetsmatrise for dette enkle temaet.
