---
title: "Komponenten"
description: "Die gemeinsamen Komponenten des Themas, einzeln gezeigt und mit ihren Standardeinstellungen. Keine davon ist speziell an diese Seite angepasst."
faq:
  - question: "Was nimmt die FAQ-Partiale entgegen?"
    answer: "Eine Liste mit `question` und `answer` für jeden Punkt. Die Punkte unten kommen aus dem Front Matter dieser Seite, und dieselben Daten erzeugen auch automatisch das FAQPage-Schema."
  - question: "Braucht eine Website alle diese Komponenten?"
    answer: "Nein. Die meisten Seiten nutzen nur Header, Footer, Fließtext und Bilder. Eine Komponente wird gewählt, weil der Inhalt genau diese Form braucht – nicht umgekehrt."
  - question: "Warum werden hier nicht alle Komponenten des Themas gezeigt?"
    answer: "Die Bibliothek enthält nur Komponenten, die auf mindestens zwei Seiten unserer Lösungen genutzt werden. Die Musterfläche existiert nur auf einer Seite und wurde daher entfernt."
demo:
  hero_label: "Bibliothek für die Komponenten des Themas"
  heroes_title: "Hero-Varianten"
  heroes_description: "Dieselbe Partiale zeigt eine Farbfläche oder ein Bild, mit gleichmäßigem Abstand um den Text oder mehr Platz darüber."
  hero_color: "Hero mit Farbhintergrund"
  hero_banner: "Hero mit Bild und gleichmäßigem Abstand"
  hero_overlay: "Hero mit Bild und mehr Platz über dem Text"
  heading_title: "Abschnittsüberschrift"
  heading_description: "Dieselbe Partiale in zwei Ausrichtungen: Standard linksbündig, und optional zentriert, wenn ein Abschnitt für sich allein steht."
  heading_example_title: "Eine Abschnittsüberschrift mit Luft rundherum"
  heading_example_description: "Die Beschreibung sagt in einem oder zwei Sätzen, was der Abschnitt enthält."
  heading_left_caption: "Standard: linksbündig, ohne Augenbraue und Trennlinie."
  heading_centered_caption: "Zentriert, mit Augenbraue und Trennlinie."
  heading_eyebrow: "Beispiel"
  statement_title: "Zitatband"
  statement_description: "Ein dunkles Zitatband, das der Seite eine redaktionelle Pause gibt. Text und Quelle kommen aus dem Inhalt, und das Band nutzt die Sekundärfarbe."
  statement_quote: "Das Thema besitzt den Rahmen. Die Website füllt ihn mit ihren eigenen Inhalten."
  statement_source: "Das Prinzip dieser Werkstatt"
  faq_title: "Fragen und Antworten"
  faq_description: "Die FAQ-Partiale zeigt Fragen und Antworten als einklappbare Liste, ohne JavaScript. Die Fragen oben kommen aus dem Front Matter."
  byline_title: "Autorenzeile"
  byline_description: "Die Autorenzeile übernimmt Autor und Daten von der Seite selbst. Die Zeile unten stammt von der Inhaltsseite, nicht von hier."
  byline_updated_label: "Zuletzt aktualisiert"
  price_title: "Preisformat"
  price_description: "Die Preis-Partiale gruppiert ganze Zahlen in Tausendern mit Leerzeichen. Sie schreibt nur die Zahl – Währung und Erklärung sind Text im umgebenden Inhalt."
  icons_title: "Symbole"
  icons_description: "Heroicons Outline 24 px, gezeigt über `components/icon.html`. Die Symbole sind dekorativ und für Hilfsmittel verborgen, der Text daneben muss also immer erklären, was sie bedeuten."
  form_title: "Formularfelder"
  form_description: "Das Thema liefert die Klassen `.field`, `.field-input` und `.field-error`. Jede Website besitzt ihre Felder, Namen und Validierungstexte selbst – hier ist ein konkretes Beispiel."
---
Oben auf dieser Seite steht der Hero mit Bildpanel (`components/hero.html`). Er ist die einzige Hauptüberschrift der Seite: Der Text liegt auf Mobilgeräten in einem Panel unter dem Foto und ab Tabletgröße auf dem Foto. Ziehen Sie das Fenster in der Breite, um den Wechsel zu sehen.

Unter dem Hero kommen die Komponenten eine nach der anderen. Jede Demo beginnt mit dem Partial-Namen in Monospace, dann Titel und kurze Erklärung, und schließlich die Komponente selbst in einem Rahmen innerhalb des Containers. Die Abschnitte wechseln die Hintergrundfarbe, sodass Sie sehen, wo eine Komponente endet und die nächste beginnt. Die Schaltfläche „Nach oben“ rechts unten kommt aus dem Footer und erscheint, sobald Sie etwas gescrollt haben.

Die Bibliothek enthält nur Komponenten, die auf mindestens zwei Seiten unserer Lösungen genutzt werden. Die Musterfläche, die nur auf einer Seite existiert, wurde entfernt. Der Bildteil der Bibliothek mit Voreinstellungen, eigenen Größen und Karussell liegt auf [Bilder](/de/bilder/).
