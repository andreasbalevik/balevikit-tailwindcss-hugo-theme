---
title: "Inhalt"
description: "Typografie, Hierarchie und die Muster aus unseren Hugo-Lösungen – auf einer Seite zusammengefasst, nur was auf mindestens zwei Seiten genutzt wird."
date: 2026-12-10
lastmod: 2026-12-10
author: "Beispielautorin"
---
Diese Seite ist das ganze Inhaltsbuch: Text, Hierarchie und die Muster aus den Lösungen. Sie nutzt bewusst die Standard-Abschnittsvorlage des Themas, ohne eigene Layouts.

Die Hierarchie ist einfach, damit Lesende immer wissen, wo sie sind:

1. Die Seite hat eine Hauptüberschrift (`h1`) aus der Vorlage.
2. Jeder natürliche Teil des Textes bekommt eine Überschrift der Ebene zwei (`h2`).
3. Unterabschnitte nutzen Ebene drei und vier (`h3`, `h4`) – nie als Dekoration, nur wenn der Text wirklich tiefer geht.

Fließtext und Überschriften nutzen überall dieselben benannten Schriftrollen. Längere Textblöcke bleiben in einer zentrierten Lesespalte, während Tabellen und Bereichsflächen die volle Breite nutzen dürfen. Links sind immer unterstrichen, also auch ohne Farbe erkennbar.

## Unsere Hugo-Lösungen

Sechs Websites, ein Thema – mit unterschiedlichen Inhaltsmodellen und Schemas. Nur Muster, die auf mindestens zwei Seiten genutzt werden, sind hier und in der Komponentenbibliothek enthalten; der Rest wurde entfernt.

| Lösung | Was sie ist | Inhaltsmodelle | Schema und Anpassung |
| --- | --- | --- | --- |
| Balevik IT | Eigene Beratungsseite | Leistungen, Referenzen, Kontakt, Dank | `LocalBusiness`, `FAQPage`; Startseite aus Abschnitts-Partialen zusammengesetzt |
| Leikanger Auto | Werkstatt und Autovermietung | Leistungen als Liste, Mietoptionen, Über uns, Kontakt | `LocalBusiness`, `FAQPage`, `ItemList`; eigene Formular- und Preis-Partiale |
| Fjord Apartments | Ferienwohnungen, drei Sprachen | Wohnungen (Einheiten), Aktivitäten, Info | `LocalBusiness` (lokale Überschreibung), `ItemList`; Bildlisten im Front Matter |
| Balestrand Fjord Angling | Buchbare Erlebnisse | Activities, Inspirations, Logbook, Tags | `Product`, `BlogPosting`, `ItemList`; eigene Booking-Partiale und `llms.txt` |
| Sognefjord Angling | Ratgeber und Aktivitäten auf Englisch | Ratgeber, Aktivitäten, Reiseinfo | `Article` plus eigene Schemas für Route und Auswahl; Bilder mit Quellenangabe und Lizenz |
| Leikanger skyttarlag | Vereinsseite mit Werkzeugen | Start, Warenkorb, Export, Log | Kein Schema – JavaScript-Seiten mit eigenem Layout und eigenem Skript |

## Muster, die sich wiederholen

- **Einheit: Liste vor Detail.** Wohnungen, Aktivitäten, Leistungen und Autos werden zuerst als Karten gesammelt und dann auf einer Detailseite mit Hero, Fließtext und Galerie des Themas geöffnet.
- **Preis und Optionen sind Daten.** Preis pro Person, Ab-Preise und Auswahlmöglichkeiten liegen im Front Matter, sodass dieselben Zahlen Karten, Tabellen und Schema speisen können.
- **FAQ ist Inhalt und Schema zugleich.** Fragen im Front Matter werden als `FAQPage`-Schema gerendert und, wo sie gezeigt werden, mit `components/faq.html`.
- **Artikel mit Autor.** Inspiration und Ratgeber tragen Autorenzeile, Veröffentlichungs- und Aktualisierungsdatum sowie Bilder mit Quellenangabe und Lizenz.
- **Kontakt führt zur Bestätigung.** Jede Anfrage endet auf einer eigenen Bestätigungsseite (Dank, Quittung oder Anfragebestätigung).
- **Mehrere Sprachen, gleiche Struktur.** Fjord Apartments läuft auf Norwegisch, Englisch und Deutsch mit identischer Front-Matter-Struktur; nur Texte und Alt-Texte werden übersetzt.

Lokale Anpassungen bleiben bewusst klein: ein überschriebenes JSON-LD-Schema, eine Booking-Partiale, eine eigene Listen-Vorlage für einen Bereich. Das Thema besitzt weiterhin `baseof`, Header, Footer und die Bildpipeline. Schweres JavaScript liegt im eigenen Skript der Website, geladen über `custom-script.html`. Die Komponenten hinter diesen Mustern sind auf [Komponenten](/de/komponenter/) benannt, die Bilder in jeder Größe auf [Bilder](/de/bilder/).
