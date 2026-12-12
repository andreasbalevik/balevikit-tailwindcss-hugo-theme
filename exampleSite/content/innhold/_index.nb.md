---
title: "Innhold"
description: "Typografi og hierarki, og mønstrene fra de virkelige Hugo-løsningene – samlet på én side: kun det som brukes på minst to sider."
date: 2026-12-10
lastmod: 2026-12-10
author: "Eksempelforfatter"
---
Denne siden er hele innholdsboken: tekst, hierarki og mønstrene fra løsningene. Den bruker temaets standardmal for seksjoner, uten egendefinerte oppsett – samme mal som gir oversiktene på [Komponenter](/komponenter/) og [Bilder](/bilder/) sin resten av rammen.

Hierarkiet er bevisst enkelt, så leseren alltid vet hvor hun er:

1. Siden har én hovedoverskrift (`h1`) fra malen.
2. Hver naturlig del av teksten får en overskrift på nivå to (`h2`) – som «Typografi i praksis» under.
3. Underseksjoner bruker nivå tre og fire (`h3`, `h4`) – aldri som pynt, kun når teksten faktisk går dypere.

Brødtekst og overskrifter bruker samme navngitte typeroller overalt. Lengre tekstblokker holdes i en smal, sentrert lesekolonne, mens tabeller og seksjonsflater kan bruke hele bredden.

## Typografi i praksis

Et vanlig avsnitt er kort nok til å leses i ett åndedrag, men langt nok til at setningene kan bygge på hverandre. **Uthevet tekst** viser hva som er viktigst, mens *kursiv tekst* gir roligere fremheving. En [lenke til kontaktsiden](/kontakt/) er alltid understreket, så den er gjenkjennelig også uten farger.

### Lister samler det som hører sammen

- Første punkt får plass til en hel tanke.
- Andre punkt viser at punktene kan brytes over linjer uten at avstanden forsvinner.
- Tredje punkt holder samme ro og samme innrykk.

1. Nummererte lister passer til rekkefølger og steg.
2. Rekkefølgen skal tåles å leses høyt.

> Et blokksitat brukes når noen andre har sagt det viktigste, eller når ett poeng fortjener en pause. Det skal fortsatt være en del av teksten rundt.

Kort kode, for eksempel `hugo --minify`, står midt i setningen. En hel kodeblokk får egen linje:

```text
{{ partial "components/prose-content.html" . }}
```

#### Nivå fire: detaljer under et nivå tre

Nivå fire er siste nivå som fortsatt har plass i hierarkiet på vanlige sider. Det brukes til virkelige detaljer, aldri til småetiketter. Et temaavbrudd under markerer et naturlig skifte:

---

Teksten fortsetter rolig etterpå, uten ny overskrift. Det er hele poenget med hierarkiet: overskriftene viser strukturen, avsnittene forklarer den, og listene samler det som hører sammen.

## Våre Hugo-løsninger

Seks nettsteder, samme tema – med ulike innholdsmodeller og skjema. Tabellen viser hva temaet faktisk brukes til i drift.

| Løsning | Hva den er | Innholdsmodeller | Skjema og tilpasninger |
| --- | --- | --- | --- |
| Balevik IT | Egen konsulentside | Tjenester, referanser, kontakt, takk | `LocalBusiness`, `FAQPage`; forsiden satt sammen av seksjons-partials |
| Leikanger Auto | Verksted og bilutleie | Tjenester som liste, utleigealternativer, om oss, kontakt | `LocalBusiness`, `FAQPage`, `ItemList`; egne partials for skjema og pris |
| Fjord Apartments | Ferieleiligheter, tre språk | Leiligheter (enheter), aktiviteter, info | `LocalBusiness` (lokal override), `ItemList`; bildelister i frontmatter |
| Balestrand Fjord Angling | Opplevelser som bookes | Activities, Inspirations, logbook, tags | `Product`, `BlogPosting`, `ItemList`; egne booking-partials og `llms.txt` |
| Sognefjord Angling | Guider og aktiviteter på engelsk | Guider, aktiviteter, reiseinfo | `Article` pluss egne skjemaer for rute og valg; bilder med kilde og lisens |
| Leikanger skyttarlag | Klubbside med verktøy | Forside, handlekorg, eksport, logg | Ingen skjema – JS-sider med eget oppsett og nettstedets eget skript |

## Mønstre som brukes igjen

Bare mønstre som finnes på minst to sider i løsningene, er med her og i komponentbiblioteket. Resten er fjernet – hellere én tydelig referanse enn femton halvgode eksempler.

### Enhet: liste før detaljside

Leiligheter, aktiviteter, tjenester og biler samles først som kort i en liste, deretter åpnes enheten. Detaljsiden bruker temaets hero, prosa og galleri. Prinsippet gjelder Fjord Apartments, Balestrand og Leikanger Auto – og er samme kortmønster som seksjonsoversiktene i demoen.

### Pris og alternativer er data

Pris per person, fra-priser og valgalternativer ligger i frontmatter – ikke i brødteksten, og aldri skrevet to steder. Slik kan samme tall brukes i kort, tabell og skjema. Balestrand (pris per person) og Leikanger Auto (fra-priser og alternativlister) bruker begge mønsteret.

### FAQ er innhold og skjema samtidig

Vanlige spørsmål ligger i frontmatter og rendres både som `FAQPage`-skjema og – på siden der de vises – med `components/faq.html`. Brukt på Balevik ITs tjenesteside, Leikanger Auto og Fjord Apartments, pluss Balestrands aktivitet- og inspirasjonssider.

### Artikkel med forfatter

Inspirasjon og guider har forfatter, publisert- og oppdatertdato, og bilder med kreditert kilde og lisens. Balestrand bruker byline på fire sidetyper; Sognefjord Angling fører forfatter og gjennomgangsdato på guidene. Komponentene vises navngitt på [Komponenter](/komponenter/).

### Kontakt fører til bekreftelse

Forespørsel, bestilling eller melding går alltid til en egen bekreftelsesside (*Takk*, *Kvittering* eller *Forespørselsbekreftelse*). Brukt hos Balevik IT, Leikanger Auto og Balestrand. Flyten er beskrevet på [Kontakt](/kontakt/).

### Bilder med alt-tekst og kilde

Hvert bilde har beskrivende alt-tekst i frontmatter-listen, og guidebilder har i tillegg fotograf, lisens og tatt-dato. Bildene gjenbrukes mellom hero, galleri og kort med riktig beskjæring hver gang. Alle størrelsene finner du på [Bilder](/bilder/).

### Flere språk, samme struktur

Fjord Apartments driftes på norsk, engelsk og tysk med identisk frontmatter-struktur – kun tekster og alt-tekster oversettes. Språkvelgeren viser bare sidens faktiske oversettelser, akkurat som i demoen.

## Grensen mellom tema og nettsted

Lokale tilpasninger er bevisst små: ett overstyrt JSON-LD-skjema, en booking-partial, en egen listemal for én seksjon. Temaet eier fortsatt `baseof`, header, footer og bildepipe. Tung JavaScript – handlekurv, rutevalg og planlegging – ligger i nettstedets eget skript via `custom-script.html`. Temaets eget skript gjør kun det som hører til rammen: meny, språkvelger, til-toppen og karusell.
