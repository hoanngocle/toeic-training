---
name: English Space learning-home preview
description: Provisional visual record of the disposable standalone HTML preview.
colors:
  bg: "#f5f7f6"
  paper: "#fff"
  ink: "#193a3d"
  muted: "#647573"
  line: "#dce5e1"
  rail: "#153b3e"
  rail-text: "#b7cdca"
  mint: "#dff1e7"
  mint-ink: "#285e4b"
  lavender: "#eeedf9"
  lavender-ink: "#62538a"
  accent: "#236752"
  on-accent: "#fff"
  hover: "#e9efec"
  track: "#dce7e1"
  preview: "#f0f5f2"
  exam: "#204b50"
  exam-text: "#c2d8d7"
  outline: "#238566"
  button-hover: "#1b4938"
  nav-active: "#d4ebdf"
  nav-active-ink: "#193e33"
  nav-hover: "#234a4c"
  dark-bg: "#142527"
  dark-paper: "#1b3032"
  dark-ink: "#e0eeea"
  dark-muted: "#a2bbb5"
  dark-line: "#345051"
  dark-rail: "#102022"
  dark-mint: "#284d40"
  dark-mint-ink: "#ccebd8"
  dark-lavender: "#38354e"
  dark-lavender-ink: "#ddd5f5"
  dark-accent: "#a8d9be"
  dark-on-accent: "#183d2e"
  dark-hover: "#293f3e"
  dark-track: "#38544b"
  dark-preview: "#243b38"
  dark-exam: "#22464c"
  dark-outline: "#b0e0c6"
  dark-button: "#b7dec5"
  dark-button-ink: "#193e2c"
  dark-button-hover: "#d2ebda"
typography:
  display:
    fontFamily: "Vietnam, sans-serif"
    fontSize: "32px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.035em"
  headline:
    fontFamily: "Vietnam, sans-serif"
    fontSize: "30px"
    fontWeight: 600
    lineHeight: 1.4
    letterSpacing: "-0.035em"
  title:
    fontFamily: "Vietnam, sans-serif"
    fontSize: "19px"
    fontWeight: 600
    letterSpacing: "-0.025em"
  body:
    fontFamily: "Vietnam, sans-serif"
    fontSize: "14px"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Vietnam, sans-serif"
    fontSize: "12px"
    fontWeight: 500
rounded:
  progress: "3px"
  filter-button: "5px"
  control: "7px"
  nav: "8px"
  popover: "12px"
  module: "14px"
  circle: "50%"
spacing:
  filter-inset: "4px"
  inline-sm: "8px"
  inline: "12px"
  secondary-gap: "17px"
  section-gap: "18px"
  card-inset: "22px"
  column-gap: "30px"
  page-inset: "40px"
components:
  button-primary:
    backgroundColor: "{colors.mint-ink}"
    textColor: "{colors.paper}"
    rounded: "{rounded.control}"
    padding: "10px 16px"
  button-primary-hover:
    backgroundColor: "{colors.button-hover}"
  card-vocabulary:
    backgroundColor: "{colors.mint}"
    textColor: "{colors.mint-ink}"
    rounded: "{rounded.module}"
    padding: "22px 26px"
  card-grammar:
    backgroundColor: "{colors.lavender}"
    textColor: "{colors.lavender-ink}"
    rounded: "{rounded.module}"
    padding: "22px"
  card-exam:
    backgroundColor: "{colors.exam}"
    textColor: "{colors.paper}"
    rounded: "{rounded.module}"
    padding: "22px"
  nav-active:
    backgroundColor: "{colors.nav-active}"
    textColor: "{colors.nav-active-ink}"
    rounded: "{rounded.nav}"
    padding: "11px 14px"
---

# Design System: English Space learning-home preview

## Overview

This record describes only `public/previews/learning-home/index.html`, using the direction in `../learning-home-preview.md`. It is provisional pending user preview feedback; it establishes no application-wide brand decisions. Values are extracted from source CSS, including later cascade overrides, rather than sampled computed styles.

The preview presents a focused learning workspace: a teal navigation rail, cool daylight canvas, subject-colored modules, and a secondary progression panel. Vocabulary leads with an interactive word sample; grammar and exam preparation share a compact row.

## Colors

Teal carries navigation and text; mint identifies vocabulary, lavender identifies grammar, and deep teal identifies exam preparation. Paper surfaces and fine neutral borders frame progression and utilities. The frontmatter records light values and their explicit dark overrides. `rail-text` and `exam-text` retain their light values in dark mode.

Primary actions use `mint-ink`, rather than the general `accent` token. Dark primary actions use `dark-button` with `dark-button-ink`. The preview retains its pale active navigation treatment in both themes.

## Typography

The CSS family `Vietnam` loads local Be Vietnam Pro at weights 400, 500, 600, and 700, followed by `sans-serif`. Desktop hero and vocabulary titles are 32px and 30px at widths of at least 1060px; later overrides keep these sizes even above 1600px. Other roles vary by viewport: the mobile hero is 28px, then 25px at 370px or below; secondary module titles reach 20px at that smallest breakpoint. Module body copy is 13px desktop and 12px mobile. Metadata is generally 10–12px. Numeric progress uses tabular figures.

## Layout

The desktop rail is 216px; the workspace follows it. Main content has a 1380px maximum width, 40px horizontal padding, and a 32px top inset at widths of at least 1060px. The learning/progression grid uses `minmax(0,1fr) 276px` and a 30px gap. Vocabulary includes a 210px word sample column; secondary modules form two equal columns with a 17px gap.

At 1200px the rail narrows to 190px; at 1050px it becomes an 82px icon rail. At 820px the main grid stacks, with progression and its note sharing a row. At 560px the rail disappears, progression stacks, the page inset becomes 20px, and fixed bottom navigation reserves 80px of main bottom padding. The two secondary modules remain side by side. At 370px the page inset is 15px and card spacing tightens.

## Elevation & Depth

No box shadows are used. Depth comes from colored module surfaces, paper panels, and 1px dividers. The account popover uses a border and stacking order rather than a shadow.

## Shapes

Learning and progression cards use 14px corners. Navigation uses 8px, primary controls 7px, filter buttons 5px, and the progress track 3px. Account and icon controls are circular. Icons are inline outlined SVG, normally 21px with a 1.7 stroke; component overrides range from 13px to 29px. The level marker uses a double outlined polygon seal.

## Components

- Primary button: 42px minimum height, 10px by 16px padding, 500 weight, and a 0.2s background transition. It becomes 11px text with 9px by 12px padding on mobile.
- Text button: transparent, 32px minimum height, with a right arrow moving 4px on hover.
- Module filter: a padded neutral track with paper selected state and `aria-pressed` state. Selection changes visible modules.
- Vocabulary sample: three pagination dots, a next-word control, and a 0.28s reveal. The selected dot widens to 16px.
- Progression: paper surface with a neutral border, 23px default padding, a 6px track, and expandable detail. Its sample begins at zero progress.
- Navigation: 46px default minimum row height; active mint fill; hover deep teal. Mobile navigation is fixed with safe-area padding and a 65px minimum height.
- Focus: interactive elements receive a 3px `outline` color ring with a 4px offset. Reduced-motion preference disables animation and transitions and removes smooth scrolling.

## Do's and Don'ts

- Do keep this record scoped to the standalone preview until feedback confirms a direction.
- Do preserve the source's subject colors, Vietnamese font coverage, theme states, and keyboard focus treatment when reproducing the preview.
- Don't infer functional learning sessions or saved progress from this disposable interface; its content and progression are illustrative.
- Don't treat these preview tokens as replacements for the application's existing design context.
