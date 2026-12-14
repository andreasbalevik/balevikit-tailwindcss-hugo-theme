---
title: "Bilder"
description: "Dasselbe Foto in jeder Voreinstellung, eigenen Größen und Breiten – sehen Sie, wie Zuschnitt, Bildquellen und Ladeverhalten mit der Bildschirmbreite wechseln."
demo:
  presets_title: "Voreingestellte Zuschnitte"
  presets_lead: "Jede Voreinstellung liefert eine Breitenleiter pro Breakpoint – Mobil, Tablet und Desktop – jeweils als WebP und JPEG, beschrieben mit `w`-Deskriptoren und `sizes`. Die Zahlen unter dem Text sind die Maße, auf die das Bild zugeschnitten wird. Der Browser wählt die Quelle nach Breite: Desktop ab 1024 px, Tablet ab 768 px und Mobil als Standard."
  custom_title: "Eigene Größen"
  custom_lead: "Passt keine Voreinstellung, kann das Layout eigene Maße für Desktop, Tablet und Mobil übergeben. Das Beispiel unten ist ein breites Banner und ein hoher Zuschnitt desselben Fotos – der hohe zeigt auch, was der Crop-Anker mit dem Ausschnitt macht."
  custom_wide_caption: "Eigenformat breit: 1600 × 700 auf Desktop, 1200 × 800 auf Tablet, 800 × 600 auf Mobil."
  custom_tall_caption: "Eigenformat hoch: 480 × 720, mit Anker „Top“ – der obere Teil des Fotos bleibt im Zuschnitt erhalten."
  widths_title: "Dasselbe Bild, verschiedene Breiten"
  widths_lead: "Die Bild-Partiale füllt immer den Container, in dem sie liegt. Die gestrichelten Rahmen unten zeigen die Containerbreite, sodass Sie sehen können, dass das Kartenbild seinen Zuschnitt beim Skalieren behält. Ändern Sie die Fensterbreite oder öffnen Sie die Seite auf dem Handy und beobachten Sie, wie die Bildquelle unter 768 px auf die Mobilvariante wechselt."
  width_full_caption: "Volle Containerbreite."
  width_half_caption: "Halbe Breite auf Desktop, volle Breite auf Mobil im selben Raster wie die Karten."
  width_third_caption: "Ein Sechstel des Containers."
  width_narrow_caption: "Schmale Spalte – nützlich in Artikeln und Seiten mit wenig Inhalt pro Block."
  carousel_lead: "Das Karussell zeigt denselben „card“-Zuschnitt in einer wischbaren Reihe, mit Schaltflächen und Vollbildansicht in einem nativen Dialog. Die Vollbildansicht zeigt immer das ganze Bild unbeschnitten."
  alt_title: "Alt-Text und Ladeverhalten"
  alt_lead: "Hero-Bilder laden zuerst und erhalten `fetchpriority=high`. Alle anderen Bilder laden, wenn sie sich dem Bildschirm nähern. Alt-Text ist Pflicht und soll beschreiben, was das Bild zeigt – leerer Alt-Text ist nur für rein dekorative Bilder."
  alt_eager_caption: "Sofortiges Laden mit beschreibendem Alt-Text."
  alt_decorative_caption: "Leerer Alt-Text: nur für dekorative Bilder, bei denen nichts verloren geht."
  breakpoint_title: "Breakpoints in der Entwicklung"
  breakpoint_lead: "In der Entwicklungsumgebung (`npm run dev`) zeigt ein Streifen oben auf der Seite den aktiven Breakpoint – xs, sm, md, lg, xl und 2xl. Er wird über `showBreakpointIndicator` in der Konfiguration gesteuert und erscheint nie in der Produktion. Die Bilder wechseln Quelle und Zuschnitt bei 1024 px (lg) und 768 px (md) – denselben Stufen, die Header und Raster nutzen: Das Hero wird unter 768 px in 8:5 beschnitten, ab 768 px in 3:2 und ab 1024 px in 16:9."
---
Alles auf dieser Seite ist dasselbe Demo-Foto, gezeigt über die Bild-Partiale des Themas. Es geht um die Kontrolle des Aufbaus, nicht um neue Motive: dieselbe Datei in vier Zuschnitten, zwei eigenen Größen, vier Breiten, einem Karussell und zwei Arten, Bilder zu kennzeichnen.

Ziehen Sie das Fenster schmaler oder breiter, während Sie schauen – oder öffnen Sie die Seite auf dem Handy. Zuschnitt und Bildquelle wechseln an denselben Breakpoints wie der Rest des Themas, sodass Sie Bilder und Text gemeinsam beurteilen können. Keines der Bilder wird von außen geladen; Hugo verarbeitet alles lokal.
