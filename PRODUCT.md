# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

- **College students**: the incoming workforce and a large voting bloc. They usually arrive from a social media share and read on a phone.
- **Working professionals**: adults already feeling the economic effects of developments like data centers.
- **Policymakers**: people who can write legislation and push for regulation.
- **The teacher**: evaluates the site as the group's "communication initiative" during a two-week live demo.

## Product Purpose

This is a student group's class-project website. It argues that AI data center development should include transparent resource reporting, environmental oversight, and meaningful community participation. It explains the evidence in plain language and gives visitors a ready-made message to send to a legislator or local official.

Success means visitors read the evidence sections and reach the Take Action page. Vercel Web Analytics measures visitors and page views; Take Action page views stand in for template use.

## Positioning

The site is careful and balanced, not activist: it restates only the group's write-up, labels every estimate and projection as such, keeps every caveat, and ties each concern to a specific question residents can bring to officials.

## Operating Context

The site has six static pages: Home, Electricity & Emissions, Water & Lifecycle, Communities, Take Action, and Sources. It is deployed on Vercel (Hobby plan) for about two weeks and shared through social media.

## Capabilities and Constraints

- Plain HTML, one shared CSS file, and small JS. No framework, build step, backend, or form submission.
- The Take Action template builds a message live, then copies it or opens it in the visitor's email app. Nothing is sent or stored.
- All content comes from `docs/project-text.md`. Do not add facts or numbers.
- Caveats that must survive are listed in `docs/superpowers/specs/2026-12-02-ai-data-center-site-design.md`.
- Redesign (2026-12-02): web fonts and subtle motion that respects reduced-motion settings are now allowed. Graphics are custom illustrations, richer data graphics, and a custom icon set.

## Brand Commitments

- Site title: "AI's Hidden Footprint: Data Centers & the Environment".
- The footer is anonymous: "A class project." plus a link to Sources. No names, course, or university.
- The feel must be professional, informative, and friendly. It must not feel corporate, childish, alarmist, or academic/dry.

## Evidence on Hand

- Seven sources: IEA 2025, Smith et al./LBNL 2026, Zewe/MIT News 2025, UNEP 2024, Ihejirika/NRDC 2023, Hilt & Baars/SELC 2026, Sopyla 2026. They are linked on `sources.html`.
- There are no photographs and no group or university logos. Do not invent statistics, quotes, or testimonials.

## Product Principles

1. Separate documented facts from estimates and open questions, visibly, every time.
2. Plain language first; sources are always one click away.
3. Every section ends with something the reader can ask or do.
4. Present the topic as balanced public-interest information, not alarm.

## Accessibility & Inclusion

- Readable on a phone and a laptop.
- Semantic HTML, sufficient contrast, labeled form fields, and full keyboard use.
- Charts have text alternatives.
- Motion respects `prefers-reduced-motion`.
