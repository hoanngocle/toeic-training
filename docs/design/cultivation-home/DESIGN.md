---
name: E. SPACE cultivation Home preview
description: Scoped record of the user-pinned xianxia HTML preview, extracted from its shipped stylesheet and assets.
colors:
  ink: "#192c1c"
  jade: "#174a39"
  gold: "#e4cf87"
  muted: "#4c6452"
  paper: "#f4f3ed"
  hero-text: "#fff9dd"
  hero-gold: "#ecd68c"
  button-text: "#fff8df"
  focus-gold: "#a79045"
  badge-paper: "#fffef2a8"
  badge-border: "#d5d8bc"
  track: "#d4ddc2"
  progress: "#4caa82"
  preview-paper: "#faf9f0ed"
  preview-border: "#b7bd9a"
  close-paper: "#e9eddb"
  close-hover: "#dbe5ca"
typography:
  display:
    fontFamily: "'Times New Roman', Georgia, serif"
    fontSize: "clamp(33px, 2.72vw, 57px)"
    fontWeight: 700
    lineHeight: 1.08
    letterSpacing: "-0.015em"
  title:
    fontFamily: "'Times New Roman', Georgia, serif"
    fontSize: "clamp(23px, 1.78vw, 36px)"
    fontWeight: 700
    lineHeight: 1.18
    letterSpacing: "-0.025em"
  body:
    fontFamily: "'Times New Roman', Georgia, serif"
    fontSize: "18px"
    lineHeight: 1.5
  label:
    fontFamily: "'Times New Roman', Georgia, serif"
    fontSize: "clamp(12px, 0.95vw, 18px)"
    lineHeight: 1.2
rounded:
  hero-clip: "23px"
  badge: "12px"
  track: "10px"
  preview: "14px"
  close: "6px"
spacing:
  gutter: "clamp(20px, 1.65vw, 36px)"
  cards: "19px"
  progression-top: "22px"
  section-top: "16px"
  preview-padding: "24px"
  mobile-gutter: "15px"
components:
  button-jade:
    backgroundColor: "transparent"
    textColor: "{colors.button-text}"
    padding: "7px 30px"
  button-close:
    backgroundColor: "{colors.close-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.close}"
    padding: "8px 15px"
  button-close-hover:
    backgroundColor: "{colors.close-hover}"
  badge:
    backgroundColor: "{colors.badge-paper}"
    textColor: "{colors.ink}"
    typography: "{typography.label}"
    rounded: "{rounded.badge}"
    padding: "5px 9px"
  preview-panel:
    backgroundColor: "{colors.preview-paper}"
    textColor: "{colors.ink}"
    rounded: "{rounded.preview}"
    padding: "{spacing.preview-padding}"
---

# Design System: E. SPACE cultivation Home preview

## Overview

**Creative North Star: "The supplied cultivation learning Home"**

This record applies only to `public/previews/cultivation-home/`. The complete user-supplied reference fixes the emerald, pale gold and ivory xianxia world and its desktop composition. It is not the application's global design system.

**Key Characteristics:**
- Scenic jade landscapes, a scholar silhouette, ivory mist and traditional gold frames.
- Separate painted assets beneath selectable, semantic HTML text and controls.
- A compact desktop dashboard with an intentional single-column mobile adaptation.

## Colors

### Primary

Jade anchors scenery and actions. Pale gold provides warm highlights and the second hero line. These CSS colors describe live content and fallback surfaces; the illustrated palette remains embedded in the raster artwork.

### Neutral

Deep green ink and muted green support readable text against ivory paper. Cream text sits on dark jade. Badge and preview surfaces retain their observed translucent fills. The frontmatter is the normative record of CSS values, not a sampled palette of every painted pixel.

## Typography

All live text uses Times New Roman with Georgia and generic serif fallbacks. The face is an implementation choice; no exact font-match claim is made. The hero is bold with tight tracking; card titles are bold, English subtitles and the skills heading italic. Supporting copy remains HTML rather than lettering baked into art.

Base body type is recorded above. Hero supporting copy scales from 17–26px at desktop; card subtitles from 16–24px. At mobile widths, the hero is 31px with a 27px gold line, supporting copy 16px, card titles 28px and subtitles 19px. At 370px and below those become 28/25px, 15px and 25/17px respectively. Metadata is 12–13px on small screens. Numeric EXP uses tabular figures. Expanded explanatory copy has a 75ch maximum measure.

## Layout

The measured reference is 1774 × 887: sidebar 201px; hero x230–1735, y69–325; progression y347–483; three cards y562–808. These are reference measurements, not promises of pixel identity.

The implementation uses a fixed scenic rail (`clamp(170px,11.35vw,218px)`), a main column capped at 2180px, fluid gutters and hero height (`clamp(240px,14.5vw,310px)`). The scholar occupies 40% of the hero width and bleeds above its top. Progression uses 38% / remaining-width columns; three equal skill cards use a 19px gap. Intermediate adjustments occur at 1450px and 1150px; at 900px the progression and cards stack while a 118px sidebar remains.

At 600px and below, the rail is replaced by a 67px header and fixed bottom navigation of at least 69px, including safe-area padding. Main content reserves 94px below and uses 15px gutters. The hero grows to 340px, the scholar moves to the lower right, the CTA stays accessible at the lower left, and cards remain single-column with 14px gaps. At 370px and below, gutters become 12px and hero height 334px. The final mobile overrides use a 182px scholar height, reduced to 169px at the narrowest breakpoint.

## Elevation & Depth

Painted frames, mist and object shading provide most depth. CSS adds a faint sidebar shadow, inset progress track, subtle badge shadow and text shadows. Buttons brighten and move up 1px on hover, down 1px on press; skill cards rise 3px on hover. Transitions last 0.2s. Reduced-motion preferences remove transitions, animation and smooth scrolling.

## Shapes

Decorative hero, progression, skill-card and jade-button plates are separate raster assets. Preserve their framed silhouettes rather than rebuilding ornamental artwork in CSS. CSS handles clipping and ordinary utility surfaces: rounded badges, progress track, mobile active navigation, and expanded preview panels. A simple separator, progress fill and brand rule are functional CSS details, not replacement illustrations.

## Components

**Jade actions:** transparent HTML links/buttons over `button-jade.webp`, cream bold labels and a separate arrow asset. Hero and card actions have responsive sizing; mobile card actions are at least 44px high. Focus uses a 3px antique-gold outline offset 5px.

**Navigation:** five desktop items with separate gold pictograms; the active item uses the jade plate. Home is a link with `aria-current="page"`; preview actions are buttons. Mobile preserves the same five destinations in a bottom bar. A skip link appears on focus.

**Skill cards and badges:** raster panel frame and isolated book, scroll or portal art, with live titles, English subtitles, counts and buttons. Badge borders and rounded translucent fills are CSS. Decorative images have empty alt text; skill illustrations have descriptive Vietnamese alternatives.

**Progression:** live realm/level labels with an accessible progressbar at 0 of 281 EXP. Its green glint is decorative and must not imply stored progress. The current level, realm and EXP are explicitly illustrative.

**Expanded previews:** initially hidden lesson lists and journey information use ordinary paper surfaces and close buttons. Lesson actions expose `aria-expanded` and `aria-controls`; destinations include focusable headings/containers. This HTML preview does not open learning sessions, connect account data or persist results. No input fields exist on this surface.

All 23 illustrated items were generated separately with ImageGen. The local [asset manifest](assets.json) records dimensions, alpha, prompts and processing; [the brief](brief.md) records the pinned reference and scope. PNG and WebP variants retain prompt metadata. Documentation asserts no unverified fidelity or font-match score.

## Do's and Don'ts

- **Do** preserve the supplied scene, composition and separate illustrated assets within this preview.
- **Do** keep Vietnamese labels, counts and actions as semantic, selectable HTML.
- **Do** retain visible keyboard focus, reduced-motion support and truthful preview messaging.
- **Don't** promote this scoped preview into the root application's design system.
- **Don't** replace decorative raster plates with CSS illustrations or screenshot hotspots.
- **Don't** present sample EXP, level or lesson previews as connected account functionality.
