# Balevik IT theme

Bruk `DESIGN.md` for visuell retning, `AGENTS.md` for arbeidsdeling og `README.md` for oppsett og komponentbruk.

## Felles uttrykk, kundens innhold

- Rolig, tydelig, personlig og jordnært, med Balestrand og Leikanger Auto som referanser.
- Felles header/footer og lesbar typografi; kundens tekst, bilder, palett og fonter gir særpreg.
- Ikke krev kort, hero, eyebrows eller dekorasjon. Én tydelig oppgave om gangen.
- Bruk ekte bilder, moderate avrundinger, stabile hover-/fokustilstander og Tailwinds eksisterende avstander.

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
- Bruk vanlig responsiv skala: h1 `text-3xl md:text-4xl`, h2 `text-2xl md:text-3xl`, h3 `text-xl md:text-2xl`, overskrifter `font-medium`. Behold semantisk hierarki og fungerende kundetypografi.
- Render `.Content` med `components/prose-content.html`; hold h1 og UI utenfor prose.
- Nye flater må ha eksplisitt lesbar tekst. Mål lenker, ikoner og fokus mot faktisk bakgrunn; konfigvalidering dekker ikke bildeoverlegg og lokale komponenter.

## Levering

- Gjør bare bestilte endringer. Gjenbruk før nybygg og bevar kundedata/arbeidsflyt.
- Demo: `npm run dev`, `npm run build` fra temaroten. Konsument: `hugo --minify` fra prosjektroten.
- Kontroller berørt brukerflyt på 320 px, med tastatur/fokus og uten JS før utrulling. Skill bygg, målte kontroller og menneskelig visuell godkjenning.
- Ikke gjeninnfør Chromium-testrigg, generator eller omfattende kompatibilitetstester for dette enkle temaet.
