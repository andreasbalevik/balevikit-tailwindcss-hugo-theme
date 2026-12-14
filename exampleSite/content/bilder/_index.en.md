---
title: "Images"
description: "The same photo in every preset, custom sizes and widths – see how crop, image sources and loading change with screen width."
demo:
  presets_title: "Preset crops"
  presets_lead: "Each preset returns a width ladder per breakpoint – mobile, tablet and desktop – in both WebP and JPEG, described with `w` descriptors and `sizes`. The numbers under the text are the dimensions the image is cropped to. The browser picks the source by width: desktop from 1024 px, tablet from 768 px and mobile as the fallback."
  custom_title: "Custom sizes"
  custom_lead: "When no preset fits, the layout can pass its own dimensions for desktop, tablet and mobile. The example below is a wide banner and a tall crop of the same photo – the tall one also shows what the crop anchor does to the framing."
  custom_wide_caption: "Custom wide: 1600 × 700 on desktop, 1200 × 800 on tablet, 800 × 600 on mobile."
  custom_tall_caption: "Custom tall: 480 × 720, with anchor “Top” – the top of the photo is kept in the crop."
  widths_title: "The same image, different widths"
  widths_lead: "The image partial always fills the container it sits in. The dashed frames below show the container width, so you can see that the card image keeps its crop while it scales. Change the window width, or open the page on your phone, and watch the image source drop to the mobile variant below 768 px."
  width_full_caption: "Full container width."
  width_half_caption: "Half width on desktop, full width on mobile in the same grid as the cards."
  width_third_caption: "One sixth of the container."
  width_narrow_caption: "Narrow column – useful in articles and pages with little content per block."
  carousel_lead: "The carousel shows the same “card” crop in a swipeable row, with controls and a fullscreen view in a native dialog. Fullscreen always shows the whole image uncropped."
  alt_title: "Alt text and loading"
  alt_lead: "Hero images load first and get `fetchpriority=high`. All other images load as they approach the screen. Alt text is required and should describe what the image shows – empty alt is only for images that are purely decorative."
  alt_eager_caption: "Eager loading with descriptive alt text."
  alt_decorative_caption: "Empty alt text: only for decorative images where nothing is lost."
  breakpoint_title: "Breakpoints in development"
  breakpoint_lead: "In the development environment (`npm run dev`) a strip at the top of the page shows the active breakpoint – xs, sm, md, lg, xl and 2xl. It is controlled by `showBreakpointIndicator` in the config and never appears in production. The images switch source and crop at 1024 px (lg) and 768 px (md), the same levels the header and grids use: the hero is cropped 8:5 below 768 px, 3:2 from 768 px and 16:9 from 1024 px."
---
Everything on this page is the same demo photo, shown through the theme's image partial. The point is to check the setup, not to show new subjects: the same file in four crops, two custom sizes, four widths, a carousel and two ways of marking images.

Drag the window narrower or wider while you look – or open the page on your phone. The crop and the image source change at the same breakpoints the rest of the theme uses, so you can judge images and text together. None of the images is loaded from outside; Hugo processes everything locally.
