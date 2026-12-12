---
title: "Content"
description: "Typography, hierarchy and the patterns from our Hugo solutions – summarised on one page, only what is used on at least two pages."
date: 2026-12-10
lastmod: 2026-12-10
author: "Example author"
---
This page is the whole content book: text, hierarchy and the patterns from the solutions. It deliberately uses the theme's standard section template, without custom layouts.

The hierarchy is simple, so readers always know where they are:

1. The page has one main heading (`h1`) from the template.
2. Each natural part of the text gets a heading at level two (`h2`).
3. Subsections use level three and four (`h3`, `h4`) – never as decoration, only when the text really goes deeper.

Body text and headings use the same named type roles everywhere. Longer text blocks stay inside a centred reading column, while tables and section surfaces can use the full width. Links are always underlined, so they are recognisable without colour.

## Our Hugo solutions

Six websites, one theme – with different content models and schemas. Only patterns used on at least two pages are included here and in the component library; the rest has been removed.

| Solution | What it is | Content models | Schema and adaptation |
| --- | --- | --- | --- |
| Balevik IT | Own consultancy site | Services, references, contact, thanks | `LocalBusiness`, `FAQPage`; homepage composed of section partials |
| Leikanger Auto | Workshop and car rental | Services as list, rental options, about, contact | `LocalBusiness`, `FAQPage`, `ItemList`; own form and price partials |
| Fjord Apartments | Holiday apartments, three languages | Apartments (units), activities, info | `LocalBusiness` (local override), `ItemList`; image lists in front matter |
| Balestrand Fjord Angling | Bookable experiences | Activities, Inspirations, logbook, tags | `Product`, `BlogPosting`, `ItemList`; own booking partials and `llms.txt` |
| Sognefjord Angling | Guides and activities in English | Guides, activities, travel info | `Article` plus custom schemas for route and choice; images with credit and licence |
| Leikanger skyttarlag | Club site with tools | Home, cart, export, log | No schema – JavaScript pages with their own layout and site script |

## Patterns that recur

- **Unit: list before detail.** Apartments, activities, services and cars are collected as cards first, then opened on a detail page with the theme's hero, prose and gallery.
- **Price and options are data.** Price per person, from-prices and choices live in front matter, so the same numbers can feed cards, tables and schema.
- **FAQ is content and schema at once.** Questions in front matter render as `FAQPage` schema and, where shown, with `components/faq.html`.
- **Article with author.** Inspiration and guides carry byline, published and updated dates, and images with credited source and licence.
- **Contact leads to confirmation.** Every enquiry ends on its own confirmation page (Thanks, Receipt or Request confirmation).
- **Several languages, same structure.** Fjord Apartments runs in Norwegian, English and German with identical front-matter structure; only texts and alt texts are translated.

Local adaptations stay deliberately small: one overridden JSON-LD schema, a booking partial, a custom list template for one section. The theme still owns `baseof`, header, footer and the image pipeline. Heavy JavaScript lives in the site's own script via `custom-script.html`. The components behind these patterns are named on [Components](/en/komponenter/), and the images in every size on [Images](/en/bilder/).
