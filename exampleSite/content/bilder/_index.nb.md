---
title: "Bilder"
description: "Samme foto i alle forhåndsinnstillinger, egendefinerte størrelser og bredder – se hvordan beskjæring, kildebilder og last skifter med skjermbredden."
demo:
  presets_title: "Forhåndsinnstilte beskjæringer"
  presets_lead: "Hver forhåndsinnstilling gir en breddestige per brytepunkt – mobil, nettbrett og skrivebord – i både WebP og JPEG, beskrevet med `w`-deskriptorer og `sizes`. Tallene under teksten er målene bildet beskjæres til. Nettleseren velger kilde etter bredden: skrivebord fra 1024 px, nettbrett fra 768 px og mobil som standard."
  custom_title: "Egendefinerte størrelser"
  custom_lead: "Når ingen forhåndsinnstilling passer, kan oppsettet sende egne mål for desktop, tablet og mobil. Eksempelet under er et bredt banner og en høy beskjæring av samme foto – den høye viser også hva crop-anchor gjør med utsnittet."
  custom_wide_caption: "Egendefinert bred: 1600 × 700 på skrivebord, 1200 × 800 på nettbrett, 800 × 600 på mobil."
  custom_tall_caption: "Egendefinert høy: 480 × 720, med anchor «Top» – toppen av fotoet beholdes i beskjæringen."
  widths_title: "Samme bilde, forskjellige bredder"
  widths_lead: "Bildepartialen fyller alltid containeren den ligger i. De stiplede rammene under viser containerbredden, så du kan se at kortbildet beholder beskjæringen mens det skalerer. Endre vindusbredden, eller åpne siden på mobilen, og se at bildekilden skifter ned til mobilvarianten under 768 px."
  width_full_caption: "Full containerbredde."
  width_half_caption: "Halv bredde på skrivebord, full bredde på mobil i samme grid som kortene."
  width_third_caption: "En sjettedel av containeren."
  width_narrow_caption: "Smal kolonne – nyttig i artikler og sider med lite innhold per blokk."
  carousel_lead: "Karusellen viser samme «card»-beskjæring i en sveipbar rad, med knapper og fullskjermvisning i en nativ dialog. Fullskjerm viser alltid hele bildet ubeskåret."
  alt_title: "Alternativtekst og last"
  alt_lead: "Hero-bilder lastes først og får `fetchpriority=high`. Alle andre bilder lastes når de nærmer seg skjermen. Alternativteksten er påkrevd og skal beskrive hva bildet viser – tom alt er kun for bilder som er rent dekorative."
  alt_eager_caption: "Eager last med beskrivende alt-tekst."
  alt_decorative_caption: "Tom alt-tekst: kun for dekorative bilder som ingen informasjon går tapt ved."
  breakpoint_title: "Brytpunkter i utvikling"
  breakpoint_lead: "I utviklingsmiljøet (`npm run dev`) viser en stripe øverst på siden aktiv brytpunkt – xs, sm, md, lg, xl og 2xl. Den styres av `showBreakpointIndicator` i konfigurasjonen og vises aldri i produksjon. Bildene skifter kilde og utsnitt ved 1024 px (lg) og 768 px (md), som er de samme nivåene header og grid bruker: hero beskjæres i 8:5 under 768 px, 3:2 fra 768 px og 16:9 fra 1024 px."
---
Alt på denne siden er det samme demo-fotoet, vist gjennom temaets bildepartial. Hensikten er å kontrollere oppsettet, ikke å vise nye motiver: samme fil i fire beskjæringer, to egendefinerte størrelser, fire bredder, karusell og to måter å merke bilder på.

Dra vinduet smalere eller bredere mens du ser – eller åpne siden på telefonen. Beskjæringen og kildebildet endres på samme brytpunkter som resten av temaet bruker, så du kan vurdere bilder og tekst sammen. Ingen av bildene er lastet fra utsiden; alt prosesseres lokalt av Hugo.
