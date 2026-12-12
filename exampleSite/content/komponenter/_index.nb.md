---
title: "Komponenter"
description: "Felleskomponentene i temaet, vist hver for seg med sine standardinnstillinger. Ingen av dem er tilpasset denne siden spesielt."
faq:
  - question: "Hva tar FAQ-partialen imot?"
    answer: "En liste med `question` og `answer` for hvert punkt. Punktene under kommer fra frontmatter på denne siden, og samme data gir også FAQPage-skjemaet automatisk."
  - question: "Trenger en nettside alle disse komponentene?"
    answer: "Nei. De fleste sider bruker bare header, footer, prosa og bilder. Komponenten velges ut fra hva innholdet skal formidle – ikke omvendt."
  - question: "Hvorfor vises ikke alle temakomponenter her?"
    answer: "Biblioteket tar bare med komponenter som brukes på minst to sider i løsningene våre. Mønsterflaten finnes kun på én side og er derfor tatt ut."
demo:
  hero_label: "Bibliotek for temaets komponenter"
  heroes_title: "Hero i flere varianter"
  heroes_description: "Samme partial kan vise en fargeflate eller et bilde, med jevn luft rundt teksten eller mer plass over."
  hero_color: "Hero med fargebakgrunn"
  hero_banner: "Hero med bilde og jevn luft"
  hero_overlay: "Hero med bilde og mer plass over teksten"
  heading_title: "Seksjonsoverskrift"
  heading_description: "Samme partial i to justeringer: standard til venstre, og valgfritt sentrert når seksjonen skal stå alene."
  heading_example_title: "En seksjonstittel med luft rundt"
  heading_example_description: "Beskrivelsen sier hva seksjonen inneholder, i én eller to setninger."
  heading_left_caption: "Standard: venstrejustert, uten merkelapp og delelinje."
  heading_centered_caption: "Sentrert, med merkelapp og delelinje."
  heading_eyebrow: "Eksempel"
  statement_title: "Sitatband"
  statement_description: "Et mørkt sitatband som gir siden en redaksjonell pause. Tekst og kilde kommer fra innholdet, og bandet bruker sekundærfargen."
  statement_quote: "Temaet eier rammen. Nettsiden fyller den med sitt eget innhold."
  statement_source: "Prinsippet i dette verkstedet"
  faq_title: "Spørsmål og svar"
  faq_description: "FAQ-partialen viser spørsmål og svar som en sammenleggbar liste, uten JavaScript. Spørsmålene over kommer fra frontmatter."
  byline_title: "Forfatterlinje"
  byline_description: "Byline henter forfatter og datoer fra selve siden. Linjen under er hentet fra Innhold-siden, ikke skrevet inn her."
  byline_updated_label: "Sist oppdatert"
  price_title: "Prisformat"
  price_description: "Prispartialen grupperer heltall i tusen med mellomrom. Den skriver bare tallet – valuta og forklaring er tekst i innholdet rundt."
  icons_title: "Ikoner"
  icons_description: "Heroicons Outline 24 px, vist gjennom `components/icon.html`. Ikonene er dekorative og skjules for hjelpemidler, så teksten ved siden av må alltid forklare hva de betyr."
  form_title: "Skjemafelt"
  form_description: "Temaet gir klassene `.field`, `.field-input` og `.field-error`. Hvert nettsted eier feltene, navnene og valideringsteksten selv – her er et konkret eksempel."
---
Øverst på denne siden står helten med bildepanel (`components/hero.html`). Den er sidens eneste hovedoverskrift: teksten ligger i et panel under fotoet på mobil og oppå fotoet fra nettbrett og oppover. Dra vinduet i bredden for å se skiftet.

Under heroen kommer komponentene én etter én. Hver demo starter med partial-navnet i monospace, deretter en tittel og kort forklaring, og til slutt selve komponenten i en ramme inne i containeren. Seksjonene veksler bakgrunnsfarge, så du ser hvor en komponent slutter og neste begynner. «Til toppen»-knappen nederst til høyre kommer fra footeren og vises så snart du har scrollet litt.

Biblioteket inneholder kun komponenter som brukes på minst to sider i løsningene våre. Mønsterflaten, som bare finnes på én side, er tatt ut. Bildedelen av biblioteket, med forhåndsinnstillinger, egendefinerte størrelser og karusell, ligger på [Bilder](/bilder/).
