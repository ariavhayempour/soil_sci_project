---
version: 1
slug: "index-html"
primary_target: "index.html"
related_targets: ["electricity.html","water-lifecycle.html","communities.html","take-action.html","sources.html"]
---

# Surface: whole site (Home + 5 inner pages)

Mode: Read. The home page is a front door; the inner pages are plain-language evidence pages. Audience, facts and constraints are in PRODUCT.md.

User feedback that shaped this (2026-12-02):
- Round 1 (A/B/C) felt "bland and a bit too cluttered".
- The user wants it "environment focused and informative but not overload the user with info".
- The user chose D, "Field Guide in Colour".

## Direction contract

THESIS: The site is a field guide you walk through. One illustrated valley holds the power plant, river, data center and town, and every page is a stop in that valley. It refuses both the default green-NGO explainer (leaf icons, card grids) and the alarmist activist poster.

OWN-WORLD: Black title band and footer. A flat-colour landscape: sky #CFE6EE, hill sage #B9D3C2, meadow #9CC47E, river teal #12555A, sun ochre #EDBE4F, soil #6E4630, and ink #111 with a 1.5px line. Each topic owns a full-width colour field (electricity = ochre, water = teal, lifecycle = soil, communities = meadow), and wavy hill-contour edges join one field to the next. Type: Archivo heavy, slightly condensed, for display; Public Sans for reading. Numbered black map pins mark the stops. Certainty is a mark: solid = documented or estimated, hatched = projection, dashed = open question.

STORY: The visitor sees that AI is physical infrastructure in a real landscape. They follow four stops (electricity, water, lifecycle, communities), each with one graphic, a short explanation and its caveat. They see the empty disclosure label, understand the ask, and write to an official.

FIRST VIEWPORT: The black band header. Below it, a full-bleed sky with the headline "AI runs on more than code" at display scale on the left, a one-sentence lede, the argument line, and two actions (black solid "Explore the evidence", outlined "Write to an official"). The panoramic valley fills the lower half, and pins 1–4 on it link to the stops. The ochre field begins at the bottom edge. Inner pages reuse the band, a short valley strip cropped to their stop with that stop's pin, and their colour field as the page opener.

FORM: Field Guide in Colour, a user-steered fusion of my grounded list's candidate 4 (assigned: public field-guide brochure) and candidate 1 (pick: disclosure label). seed:4fad53ced294fdb8

FINISH: unreviewed and undocumented is unfinished; this build ends with the finish review, the verdict, DESIGN.md, and every shipping raster carrying its provenance

## Inner-page pattern
- Opener: the page's colour field holds the title, its pin number and a cropped valley vignette.
- After the opener, a calm paper reading column with a measure of 65–75ch.
- Figures sit in the world's style, and the caveat callout uses the certainty marks.
- Each page closes with "Questions to ask about a proposal" and a link to the next stop.
- Progressive disclosure: keep paragraphs short. Long caveats may sit in a <details> element only if they still render visibly enough.

## Accepted fixes from the mockup review
- The 2024 bar is an estimate, so the key reads "Solid: documented or estimated".
- Memphis turbines are labelled "30+", never an exact icon count that implies precision.
