# Balevik IT theme

Bruk `DESIGN.md` for visuell retning, [writing-content.md](../writing-content.md) for skrivestil og innholdsprinsipper, `AGENTS.md` for arbeidsdeling, `README.md` for oppsett og komponentbruk, og [docs/decap-cms.md](../docs/decap-cms.md) for Decap CMS-oppsett og innhaldsstruktur (særleg §9).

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

- `[params.design]`: bare `dominant`, `surface`, `secondary`, `accent`, `font_body`, `font_heading`. Fonter er `sans`/`serif`; alle valg er valgfrie.
- Bruk komplette bakgrunn-/forgrunn-par fra README. Rolige flater og enkelte fremhevede seksjoner velges etter innholdet, uten faste fargeprosenter eller seksjonsrekkefølge. Aksentknappen må ha lesbar tekst, synlig kant og fokus mot flaten den står på. Ingen ekstraroller eller separate designsystemer.
- Eksplisitte konfigegenskaper vinner over custom.css; utelatte egenskaper arver. Fontvalg alene endrer ikke paletten.
- Følg [temaets hovedprinsipp og regler for styling](../AGENTS.md#hovedprinsipp).
- Bruk Tailwinds normale teksttokens og standardklasser, Inter og felles relativ root på 112,5 % (18 px ved nettleserstandard 16 px). H1/H2/H3 er `text-4xl`/`text-3xl`/`text-2xl`, vekt 600; brødtekst er `text-base`, vekt 400 og linjehøyde 1.5 uansett headingnivå. Ingress er eksplisitt `text-lg font-normal`, ikke automatisk første avsnitt. Kort beholder kompakt visuell rolle uavhengig av semantisk headingnivå; footerens vekt 500 er et bevisst unntak. Markdown bruker felles prose-standard, ikke generell `prose-lg`. Ikke omdefiner teksttokens, gjeninnfør gamle tekstaliaser eller lag egne prosjektskalaer. Root skalerer også rem-layout; behold containerkontrakt og brytpunkter.
- Render `.Content` med `components/prose-content.html`; hold h1 og UI utenfor prose.
- Nye flater må ha eksplisitt lesbar tekst. Mål lenker, ikoner og fokus mot faktisk bakgrunn; konfigvalidering dekker ikke bildeoverlegg og lokale komponenter.

## Levering

- Gjør bare bestilte endringer. Gjenbruk før nybygg og bevar kundedata/arbeidsflyt.
- Demo: `npm run dev`, `npm run build` fra temaroten. Konsument: `hugo --minify` fra prosjektroten.
- Ikke skriv eller behold automatiserte tester av noe slag i temaet, exampleSite eller konsumentprosjektene. Ikke legg til testfiler, testfixtures, testskript, selvtester eller testrigger. Behold Hugo-bygg og produksjonsvalidering.
- Brukeren sjekker UI-endringer manuelt i nettleser. Bruk nettleserverktøy bare på forespørsel, og oppgi relevante sider, skjermbredder, handlinger og forventede resultater for brukerens kontroll. Ta med tastatur/fokus, zoom, uten JS og kontrast der endringen berører dette.
- Skill bygg, kildekontroll og faktisk visuell godkjenning; ikke påstå kontroller du ikke har utført.
- Ved oppsett av et konsumentprosjekt: legg disse verifiseringsreglene i prosjektets egne Copilot-/agentinstruksjoner, som vist i README. Ikke gjeninnfør generator eller kompatibilitetsmatrise for dette enkle temaet.
