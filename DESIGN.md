---
name: AI's Hidden Footprint
description: A field guide in colour. One illustrated valley, four stops, every number marked by how certain it is.
colors:
  ink: "#111111"
  ink-soft: "#3D3D3B"
  paper: "#FBFBF9"
  white: "#FFFFFF"
  sky: "#CFE6EE"
  ochre: "#EDBE4F"
  river: "#12555A"
  soil: "#6E4630"
  meadow: "#9CC47E"
  hill-sage: "#B9D3C2"
  valley-green: "#8AB673"
  pine: "#4F8253"
  slate-blue: "#2F5D8A"
  brick: "#B4553A"
  concrete: "#E2E3DF"
  sky-tint: "#E8F2F5"
  error: "#9A3F27"
  band-subtitle: "#D9D9D6"
  band-rule: "#8E8E8B"
  ochre-ink: "#3A2A06"
  river-mist: "#CFE7E4"
  soil-mist: "#EBD9C8"
  meadow-ink: "#1E3312"
typography:
  display:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.5rem, 5.4vw, 5rem)"
    fontWeight: 850
    lineHeight: 0.93
    letterSpacing: "-0.02em"
    fontVariation: "'wdth' 84"
  headline:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.875rem, 3.2vw, 2.75rem)"
    fontWeight: 830
    lineHeight: 0.98
    letterSpacing: "-0.015em"
    fontVariation: "'wdth' 84"
  title:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.5rem"
    fontWeight: 760
    lineHeight: 1.15
    fontVariation: "'wdth' 92"
  stat:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.75rem, 2.7vw, 2.5rem)"
    fontWeight: 820
    lineHeight: 1
    letterSpacing: "-0.01em"
    fontVariation: "'wdth' 88"
    fontFeature: "'tnum' 1, 'lnum' 1"
  lede:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.25rem"
    fontWeight: 400
    lineHeight: 1.45
  body-reading:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.125rem"
    fontWeight: 400
    lineHeight: 1.65
  body:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.0625rem"
    fontWeight: 400
    lineHeight: 1.6
  label:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.9375rem"
    fontWeight: 600
    lineHeight: 1.5
    letterSpacing: "0.01em"
  display-hero:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.75rem, 5.6vw, 5.5rem)"
    fontWeight: 850
    lineHeight: 0.93
  display-page:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.75rem, 5vw, 4.25rem)"
    fontWeight: 850
    lineHeight: 0.95
  stop-headline:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2.25rem, 4.2vw, 3.75rem)"
    fontWeight: 830
    lineHeight: 0.95
  label-title:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(2rem, 3.3vw, 3rem)"
    fontWeight: 900
    lineHeight: 0.94
  label-title-sm:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(1.5rem, 2.2vw, 2rem)"
    fontWeight: 900
    lineHeight: 0.94
  wordmark:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.375rem"
    fontWeight: 820
    lineHeight: 1.1
  stop-text:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1.1875rem"
    fontWeight: 400
    lineHeight: 1.55
  body-sm:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "1rem"
    fontWeight: 400
    lineHeight: 1.45
  caption:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.875rem"
    fontWeight: 400
    lineHeight: 1.45
  chip:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "0.75rem"
    fontWeight: 700
    lineHeight: 1
  scene-label:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "clamp(11px, 0.95cqw, 14px)"
    fontWeight: 600
    lineHeight: 1.2
  scene-label-svg:
    fontFamily: "Public Sans, Helvetica Neue, Arial, sans-serif"
    fontSize: "13px"
    fontWeight: 600
    lineHeight: 1.2
  stat-fixed:
    fontFamily: "Archivo, Archivo Narrow, Helvetica Neue, Arial, sans-serif"
    fontSize: "2rem"
    fontWeight: 900
    lineHeight: 0.95
rounded:
  none: "0px"
  node: "50%"
spacing:
  gutter: "40px"
  gutter-mobile: "22px"
  wave-edge: "clamp(36px, 5vw, 72px)"
  section-gap: "clamp(80px, 8vw, 112px)"
  field-pad-top: "clamp(96px, 10vw, 150px)"
  field-pad-bottom: "clamp(104px, 11vw, 164px)"
  row: "16px"
  wrap: "1360px"
components:
  button-primary:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "52px"
  button-primary-hover:
    backgroundColor: "{colors.river}"
    textColor: "{colors.paper}"
  button-secondary:
    backgroundColor: "transparent"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 22px"
    height: "52px"
  button-secondary-hover:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
  input:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    typography: "{typography.body}"
    rounded: "{rounded.none}"
    padding: "11px 14px"
    height: "50px"
  title-band:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.white}"
    padding: "16px 40px"
  pin:
    backgroundColor: "{colors.ink}"
    textColor: "{colors.paper}"
    width: "38px"
    height: "55px"
  next-band:
    backgroundColor: "{colors.river}"
    textColor: "{colors.paper}"
    typography: "{typography.headline}"
    padding: "clamp(36px, 4vw, 56px) 40px clamp(48px, 5vw, 72px)"
  question-row:
    textColor: "{colors.ink}"
    typography: "{typography.body-reading}"
    padding: "16px 0 16px 32px"
    width: "68ch"
  disclosure-label:
    backgroundColor: "{colors.white}"
    textColor: "{colors.ink}"
    rounded: "{rounded.none}"
    padding: "0 22px 6px"
---

# Design System: AI's Hidden Footprint

## Overview

**Creative North Star: "Field Guide in Colour"**

The site is a printed public field guide you walk through. One flat-colour illustrated valley holds the power plant, the river, the data center and the town, and every page is a stop in that valley, marked by a numbered black map pin. Each topic owns a full-width colour field (electricity ochre, water river-teal, lifecycle soil, communities meadow), and fields meet along wavy hill-contour edges traced with the world's 1.5px ink line. A black title band and black footer frame the walk.

Density is low on purpose. Each stop carries one graphic, a short explanation and its caveat; the inner pages then settle into one calm paper reading column. Information hierarchy is carried by heavy, slightly condensed Archivo against plain Public Sans, and by the ink line, not by boxes or cards.

The world's single most important device is the certainty mark. Every number on the site is drawn as solid (documented or estimated), hatched (projection) or dashed (open question), and the same three marks recur in charts, keys, callouts, list bullets and chips. The site refuses both the default green-NGO explainer (leaf icons, card grids) and the alarmist activist poster.

**Key Characteristics:**
- Flat colour fields joined by wavy contour edges, framed by a black title band and footer.
- One 1.5px ink line for illustration, rules, borders and chart outlines, held at every crop and zoom.
- Square corners everywhere; circles only for flow nodes and the pin head.
- Numbered black map pins as the wayfinding system.
- Solid / hatched / dashed certainty marks on every quantity.
- One orchestrated motion moment (the home valley rising and pins dropping), all of it gated by reduced-motion.

## Colors

A flat, printed landscape palette: four topic fields on warm off-white paper, with near-black ink doing all the drawing.

### Primary
- **Field Ink** (#111111): text, the 1.5px line, solid chart bars, map pins, the title band and footer, the primary button. Ink is the system's one constant; it draws everything.

### Secondary (the four topic fields)
- **Sun Ochre** (#EDBE4F): the electricity field (stop 1) and the warm callout tint (16% over paper) for "Known vs. estimated".
- **River Teal** (#12555A): the water field (stop 2), primary-button hover, focus outlines on form fields, text selection, the copied state. On this field text flips to paper.
- **Valley Soil** (#6E4630): the lifecycle field (stop 3). Text flips to paper.
- **Meadow** (#9CC47E): the communities field (stop 4).

### Tertiary (the valley illustration)
- **Pale Sky** (#CFE6EE): the home hero sky and the Take Action opener field; also the `:target` highlight on Sources.
- **Hill Sage** (#B9D3C2): far hills.
- **Valley Green** (#8AB673) and **Pine** (#4F8253): middle-valley ground and trees.
- **Slate Blue** (#2F5D8A): solar panels, plant walls, building panels.
- **Brick** (#B4553A): town roofs.
- **Concrete** (#E2E3DF): data-center louvres and the gas node in the power-source figure.

These seven appear inside the SVG valley and its figures; they do not become page backgrounds.

### Neutral
- **Paper** (#FBFBF9): the reading surface, the paper field, illustration fills for white buildings, pin outlines.
- **Soft Ink** (#3D3D3B): captions, hints, secondary text on paper.
- **Field secondary text** (Ochre Ink #3A2A06, River Mist #CFE7E4, Soil Mist #EBD9C8, Meadow Ink #1E3312): secondary text on each topic field, tinted from that field rather than grey.
- **Band greys** (Band Subtitle #D9D9D6, Band Rule #8E8E8B): the title band subtitle and the nav/footer hover underline.
- **Sky Tint** (#E8F2F5): the privacy note panel on Take Action. A pale wash of Pale Sky; never a page field.

### Status
- **Error** (#9A3F27): the invalid-field border and ring on the message form. Used only for form errors.
- **Label White** (#FFFFFF): the disclosure label, the letter preview, form inputs and the dashed limit box: the "printed card" surfaces that sit on paper.

Each field also sets its own secondary text colour (`--fg2`): #3A2A06 on ochre, #CFE7E4 on river, #EBD9C8 on soil, #1E3312 on meadow, #1F3A43 on sky.

### Named Rules
**The One Field Per Stop Rule.** A topic owns exactly one field colour, and it is used for that stop's opener on its own page, its section on Home, and the next-stop band that leads to it. Never reassign a field to another topic.

**The Flip Rule.** River and soil are dark fields (`f-dark`): text, pins and selection invert to paper-on-colour. Ochre, meadow, sky and paper keep ink text.

## Typography

**Display Font:** Archivo (variable, wdth 62–125, wght 400–900), with Archivo Narrow, Helvetica Neue, Arial
**Body Font:** Public Sans (variable, 400–800, italic 400–600), with Helvetica Neue, Arial

**Character:** Archivo set heavy (760–900) and narrowed to 82–92% width reads like a field-guide's printed headings: sturdy, compact, a little loud. Public Sans is plain civic text that stays out of the way.

### Hierarchy
- **Display** (850, clamp(2.5rem, 5.4vw, 5rem), 0.93, width 84%): page titles in the opener; the home hero runs larger (clamp(2.75rem, 5.6vw, 5.5rem)).
- **Headline** (830, clamp(1.875rem, 3.2vw, 2.75rem), 0.98, width 84%): section heads in the reading column and the "Questions to ask" head; home stop heads run up to 3.75rem.
- **Title** (760, 1.125–1.625rem, 1.1–1.3, width 88–92%): figure titles, cycle and flow steps, place names, legends.
- **Stat** (820, clamp(1.75rem, 2.7vw, 2.5rem), 1, width 88%, tabular lining numerals): the value under a chart bar or above a range.
- **Lede** (400, 1.25rem, 1.45): the one sentence under a page title, max 33–35em.
- **Body** (400, 1.0625rem, 1.6) for UI and short text; **Reading Body** (400, 1.125rem, 1.65, max 68ch) for the inner-page column.
- **Label** (600, 0.875–0.9375rem, letter-spacing 0.01em in illustration labels): keys, caveats, captions, map labels. Sentence case; nothing in the system is uppercased.

### Named Rules
**The Two Voices Rule.** Archivo is for headings, numbers, pins and the title band only; everything a visitor reads in sentences is Public Sans.

**The Numbers Stand Up Rule.** Every displayed quantity uses tabular lining numerals (`.num`, `font-variant-numeric: tabular-nums lining-nums`).

## Layout

A centred wrap of 1360px with 40px gutters (22px under 760px). The home page and the stop bands use a 12-column grid with 32px column gaps, placing text and graphic side by side (text 4–6 columns, graphic 7–8); under 1100px everything stacks to one column.

Fields are full-bleed bands. Each field after the first draws a wavy contour edge (height `clamp(36px, 5vw, 72px)`) over the bottom of the previous one, with the 1.5px ink line along the crest. Field padding is generous: clamp(96px, 10vw, 150px) above, clamp(104px, 11vw, 164px) below.

**Inner-page pattern.** Black title band, then an opener in the page's field colour holding the pin and title, a lede, and a full-bleed valley strip: the same valley SVG cropped by viewBox to that page's stop, with HTML labels and the strip pin positioned in viewBox coordinates. Mobile strips set their own crop width, shift and height. Then a single paper reading column at about 65–75ch (prose 68ch, the questions list 72ch), sections separated by clamp(80px, 8vw, 112px). The page ends with "Questions to ask about a proposal" and the next-stop band in the next topic's field. Take Action is the destination: it opens on the sky field with the unnumbered pin, uses a 5/7 form-and-letter grid, and has no next stop. Sources is a reference page and opens on a compact ink band with a wave edge instead of a valley strip.

### Named Rules
**The One Column Rule.** After the opener, inner pages read in one column. Figures may widen to 880px; prose never exceeds about 75ch.

## Elevation & Depth

Flat by default. Depth comes from overlapping fields, wave edges, and the layered valley (far hills, middle valley, near ground). The only shadow is a soft paper lift under the two "printed card" objects that sit on paper, the disclosure label and the letter preview.

### Shadow Vocabulary
- **Paper Lift** (`box-shadow: 0 2px 2px rgba(17, 17, 17, 0.05), 0 22px 44px -26px rgba(17, 17, 17, 0.45)`): the disclosure label and the Take Action letter. Nothing else.

### Named Rules
**The Printed Object Rule.** A shadow means "this is a document you could hold". Panels, callouts, buttons and inputs stay flat.

## Shapes

Square corners throughout (0px): buttons, inputs, callouts, chips, the label, the letter. Circles (50%) are reserved for flow and lifecycle nodes. The map pin is the one figurative silhouette: a teardrop with a round head, always ink with a 2px paper outline (inverted on dark fields). Borders and rules use the ink line in three weights: 1.5px for structure (outlines, section rules, chart keys), 1px at 35–40% ink for list hairlines, and heavy 3–10px rules only inside the disclosure label, which quotes a nutrition-label form. Wave edges are the only curves between regions.

### Named Rules
**The Certainty Mark Rule.** Solid means documented or estimated. Hatched (−45°, 2px ink stripes every 9px, inside a 1.5px ink outline) means projection. Dashed (1.5px ink dash) means open question, not yet known, or still to be filled in. Every quantity carries one of these, every chart has a key that names the ones it uses, and no mark is used decoratively. The same dashed square leads each question in the questions list, rings the key step in the water flow, outlines the "Limits" box, the empty disclosure answer boxes, the "optional" chip and the "link to be verified" chip.

**The One Line Rule.** The world draws with a single 1.5px ink stroke; in scaled SVG it is held with `vector-effect: non-scaling-stroke`.

## Components

### Buttons
Flat, square and inked; they read like stamped labels.
- **Shape:** square corners (0px), 1.5px ink border, 52px min height, 0 22px padding, Public Sans 650 at 1.0625rem, 10px gap to a 20px stroke icon.
- **Primary:** ink fill, paper text. Hover turns the fill river teal and nudges the trailing arrow 3px right.
- **Secondary:** transparent with ink border. Hover fills ink with paper text.
- **Focus:** 3px solid outline in the current ink colour, 3px offset.
- Transitions are 160ms ease on background, colour and border.

### Text links and "more" links
Underlined at 1px with 0.22em offset, thickening to 2px on hover. A "more" link is 650 weight with a trailing arrow that moves 3px on hover.

### Chips
Two small square chips on form labels: **required** (ink fill, paper text) and **optional** (dashed ink outline). Public Sans 700 at 0.75rem, 4px 7px padding. The "link to be verified" chip on Sources uses the same dashed form.

### Inputs / Fields
- **Style:** white fill, 1.5px ink border, square corners, 11px 14px padding, 50px min height. Selects use a custom ink chevron.
- **Hover:** inset 1px ink ring (the border reads 2.5px).
- **Focus:** 3px river-teal outline at 2px offset plus the inset ring.
- **Invalid:** after interaction, a brick-red border and ring (Error, #9A3F27).

### Navigation (title band)
Black band, 16px vertical padding. Site title in Archivo 820 at 82% width (1.75rem) over a 500-weight subtitle in #D9D9D6. Links are white Public Sans 500 at 0.9375rem with a 2px transparent bottom border; hover shows a grey (#8E8E8B) underline, the current page a white underline at 650 weight. On mobile the nav wraps under the title.

### Map Pin (signature)
The one pin component: an ink teardrop SVG with its number in HTML on top (Archivo 800, 46% of the pin width). Sizes come from one variable: 38px in stop heads and the next-stop band, 44px in an opener title, clamp(28px, 3.25cqw, 48px) on a valley strip. On dark fields it inverts (paper pin, ink number). The destination variant (Take Action) is not numbered: a filled dot sits in the head.

### Valley Strip (signature)
Every inner opener ends in a full-bleed strip of the same valley, cropped by viewBox to that page's stop, carrying 11–14px map labels and the strip pin. The strip pulls up under the opener text so the landscape begins right below the lede.

### Certainty Key and Charts
Charts are horizontal: solid ink bars for documented or estimated values, hatched bars or spans for projections, a 4px ink mark for a reference case. Grid lines are 1px ink at 22% opacity; there is no full-height zero rule, the bar's own left edge is zero. Values sit below their bar in the stat style with a short qualifier. A key under a 1.5px ink rule names each mark used (28 by 14px swatches, 0.875rem 600 labels).

### Caveat
An ink stroke icon (20px) beside 0.9375rem text at 560 weight, max 44em. Where the caveat is about a projection or an unknown, the icon is the matching certainty swatch.

### Questions List
"Questions to ask about a proposal": a search-glass icon and a headline, then rows under a 1.5px ink top rule, divided by 1px hairlines at 35% ink, max 68ch (`--measure`). Each row is led by the 14px dashed open-question square, 32px indent, 1.125rem text.

### Next-Stop Band
The closer of every stop page: a full-bleed band in the next stop's field colour with its own wave edge, holding that stop's pin and "Next stop: …" in Archivo 820 at 86% width, underlined 1.5px (3px on hover), with a 30px arrow that slides 4px on hover (hidden on mobile).

### Disclosure Label
A nutrition-label quotation: white card, 3px ink border, the Paper Lift shadow, a 10px ink rule under the title, a 4px rule under the summary, 1px ink rows with dotted 2.5px leaders running to italic "not disclosed" values or empty dashed answer boxes. Used for the "what's missing" argument on Home and the three asks on Take Action.

### Callouts
"Known vs. estimated" is a 1.5px ink box on a 16% ochre tint over paper, 28px 32px padding. "Limits" is a 1.5px dashed ink box on white (an open question). The Take Action privacy note is a 1.5px ink box on a pale sky tint.

## Do's and Don'ts

### Do:
- **Do** mark every quantity solid, hatched or dashed, and put a key under every chart naming the marks it uses.
- **Do** give each inner stop page its field-colour opener with the cropped valley strip and its pin, then one paper reading column held to `--measure` (68ch).
- **Do** end each stop page with the questions list and the next-stop band in the next topic's field.
- **Do** draw illustration, rules and outlines with the one 1.5px ink line, and keep it from scaling in SVG.
- **Do** use the single pin component (ink teardrop, HTML number) for every pin, and the dot variant for the destination.
- **Do** flip text, pins and selection to paper on the river and soil fields.
- **Do** gate all motion behind `prefers-reduced-motion: no-preference`, with 160ms ease for hover and cubic-bezier(0.16, 1, 0.3, 1) for entrances.

### Don't:
- **Don't** use hatching or dashing as decoration; they are claims about certainty.
- **Don't** draw a full-height zero rule on a bar chart.
- **Don't** round corners on buttons, inputs, callouts or cards; circles are only for nodes and the pin head.
- **Don't** add shadows to anything but the printed objects (the disclosure label and the letter).
- **Don't** use leaf icons, card grids, or the green-NGO explainer look, and don't use alarm red, countdowns or poster type.
- **Don't** reassign a field colour to a different topic, or use the illustration colours (slate blue, brick, pine) as page backgrounds.
- **Don't** set text in uppercase or add small labels above headings.
