---
title: "Components"
description: "The theme's shared components, shown one by one with their default settings. None of them is specially adapted to this page."
faq:
  - question: "What does the FAQ partial accept?"
    answer: "A list with `question` and `answer` for each item. The items below come from this page's front matter, and the same data also produces the FAQPage schema automatically."
  - question: "Does a website need all these components?"
    answer: "No. Most pages only use header, footer, prose and images. A component is chosen for what the content should convey – not the other way round."
  - question: "Why are not all theme components shown here?"
    answer: "The library only includes components used on at least two pages in our solutions. The pattern surface lives on a single page, so it has been removed."
demo:
  hero_label: "Library for the theme's components"
  heroes_title: "Hero variants"
  heroes_description: "The same partial can show a colour or an image, with even space around the text or more space above it."
  hero_color: "Hero with a colour background"
  hero_banner: "Hero with an image and even spacing"
  hero_overlay: "Hero with an image and more space above the text"
  heading_title: "Section heading"
  heading_description: "The same partial in two alignments: standard left-aligned, and optionally centred when a section stands on its own."
  heading_example_title: "A section title with air around it"
  heading_example_description: "The description says what the section contains, in one or two sentences."
  heading_left_caption: "Standard: left-aligned, without eyebrow or divider."
  heading_centered_caption: "Centred, with eyebrow and divider."
  heading_eyebrow: "Example"
  statement_title: "Statement band"
  statement_description: "A dark statement band that gives the page an editorial pause. Text and source come from the content, and the band uses the secondary colour."
  statement_quote: "The theme owns the frame. The website fills it with its own content."
  statement_source: "The principle of this workshop"
  faq_title: "Questions and answers"
  faq_description: "The FAQ partial shows questions and answers as a collapsible list, without JavaScript. The questions above come from front matter."
  byline_title: "Byline"
  byline_description: "The byline takes author and dates from the page itself. The line below is taken from the Content page, not typed in here."
  byline_updated_label: "Last updated"
  price_title: "Price format"
  price_description: "The price partial groups whole numbers in thousands with a space. It only writes the number – currency and explanation are text in the content around it."
  icons_title: "Icons"
  icons_description: "Heroicons Outline 24 px, shown through `components/icon.html`. The icons are decorative and hidden from assistive technology, so the text beside them must always explain what they mean."
  form_title: "Form fields"
  form_description: "The theme provides the classes `.field`, `.field-input` and `.field-error`. Each website owns its fields, names and validation text – here is a concrete example."
---
At the top of this page is the hero with image panel (`components/hero.html`). It is the page's only main heading: the text sits in a panel below the photo on mobile and on top of the photo from tablet size upwards. Drag the window width to see the shift.

Below the hero the components come one by one. Each demo starts with the partial name in monospace, then a title and short explanation, and finally the component itself in a frame inside the container. The sections alternate background colour, so you can see where one component ends and the next begins. The “Back to top” button at the bottom right comes from the footer and appears as soon as you have scrolled a little.

The library only contains components used on at least two pages in our solutions. The pattern surface, which lives on a single page, has been removed. The image part of the library, with presets, custom sizes and the carousel, is on [Images](/en/bilder/).
