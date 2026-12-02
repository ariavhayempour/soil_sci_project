# Design: AI Data Centers & the Environment — school project website

Date: 2026-12-02

## Intent and why

A student group's class project argues that AI data center development should include transparent resource reporting, environmental oversight, and meaningful community participation. The website is the project's "communication initiative": it explains the evidence to college students, working professionals, and policymakers, and gives visitors a ready-made message to send to a legislator or local official.

In practice the site is a short-lived live demo: deployed on Vercel so the teacher can view it, live for about two weeks. It should look like a real, working version of the plan described in the project write-up.

All content comes from the group's write-up, saved verbatim at `docs/project-text.md`.

## Goals

- A very simple, basic static website: plain HTML, one CSS file, one small JS file.
- Organized into the sections the write-up promises: electricity & emissions; water & equipment lifecycle; community case studies; a call-to-action template.
- Each content section has a short, easy-to-understand explanation, source links, and at least one clearly labeled graphic.
- A customizable message template visitors can fill in, copy, or open in their email app.
- Live on Vercel with Vercel Web Analytics enabled (visitors, page views).

## Non-goals

- No framework, bundler, build step, or npm dependencies.
- No backend, database, or form submission — the template never sends data anywhere.
- No photographs (none supplied; can be added later if the group sends licensed images).
- No custom domain, CMS, or long-term maintenance.

## Anti-goals (would make it a failure even if it works)

- **Adding facts or numbers not in the write-up.** The site only restates the group's claims. Plain-language rewording is fine; new claims are not.
- **Dropping the write-up's caveats.** These must survive on the page:
  - IEA figures cover *all* data centers, not AI alone.
  - 2030 figures are projections/estimates, not guaranteed outcomes.
  - Environmental footprint varies by facility (power source, cooling system, local water) — not every data center is the same.
  - Individual examples do not establish that most data centers are sited in low-income communities of color, or that siting is intentionally discriminatory.
  - SELC is a participant in the xAI dispute (it represents groups challenging xAI); its account is labeled as such.
  - Janesville's decision did not permanently rule out future data center development.
  - UNEP notes gaps in measurement and reporting.
- **Invented source URLs.** Every link must be a real page that was found and checked; any link not confirmed is flagged for the group to verify before submission.
- Looking flashy or "AI-generated"; it should read as a clean, credible student research site.

## Constraints

- Hosted on Vercel (Hobby/free plan), static files served as-is.
- Vercel Web Analytics on Hobby counts visitors and page views; custom events (e.g., "template copied") need a paid plan. So Take Action page views stand in for template use.
- Must work on phone and laptop; readable and accessible (semantic HTML, sufficient contrast, labeled form fields, keyboard-usable).

## Approaches considered

- **A. A few plain HTML pages, shared CSS, small JS for the template — chosen.** Matches the write-up's structure and its analytics plan ("pages viewed per session", "which pages attracted the most attention"). No build step; Vercel serves the folder directly.
- **B. One long page with jump links.** Simplest, but makes per-page analytics meaningless, contradicting the write-up.
- **C. A framework (Next.js/Astro).** Rejected: more tooling than a "very simple and basic" site needs.

The student picked A.

## Decided by the student

- **Site title:** "AI's Hidden Footprint: Data Centers & the Environment" (in every page header and `<title>` as "Page name — AI's Hidden Footprint").
- **Footer:** anonymous — "A class project." plus a link to Sources. No names, course, or university.
- **Analytics:** Vercel Web Analytics (free) only. No third-party analytics or click events. The group's evaluation will report visitors, page views, and Take Action page views as a proxy for template use, and state that engagement time and template clicks weren't measured.

## Site structure

Repo root is the site root (no `public/` folder needed).

| File | Page | Content (from `docs/project-text.md`) |
|---|---|---|
| `index.html` | Home | What the project is and its argument (paragraph 1); who it's for (students, professionals, policymakers — stakeholder paragraph, condensed); cards linking to each section; "Why it matters" (the "Together, these examples…" paragraph). |
| `electricity.html` | Electricity & Emissions | IEA 415 TWh (2024, ~1.5% of global) → ~945 TWh (2030 base case), AI main growth driver; LBNL US 11.8% in 2030 (range 9.5–15.3%); power source matters (renewables and natural gas both projected; fossil adds emissions); what to ask about a proposal. |
| `water-lifecycle.html` | Water & Equipment Lifecycle | Cooling and municipal water (Zewe 2025); depends on cooling system and local supply; what a credible assessment should disclose; manufacturing, minerals, e-waste across the full lifecycle (UNEP 2024); measurement gaps. |
| `communities.html` | Communities | Environmental racism definition and its limits (Ihejirika 2023); xAI Colossus, South Memphis case (Hilt & Baars 2026, SELC labeled as a party); Janesville, WI case (Sopyla 2026). |
| `take-action.html` | Take Action | Message template (below). |
| `sources.html` | Sources | Full reference list with links. |
| `style.css` | — | Shared styles. |
| `template.js` | — | Template logic, loaded only on Take Action. |

Every page shares the same header (site title + nav to all six pages, current page marked) and footer (short "class project" note + link to Sources).

### Page pattern for the three content pages

1. Short intro: what this section is about in 1–2 sentences.
2. Plain-language explanation in short subsections.
3. One labeled graphic.
4. A "What's known vs. estimated" or "Caveats" callout carrying the write-up's caveats for that section.
5. "Questions to ask about a proposal" list — drawn directly from what the write-up says a credible assessment should cover (power sources and grid demand; water source, consumption, shortage plans; lifecycle impacts).
6. Inline citations as links to the Sources page entry and/or the source itself.

### Graphics (inline SVG or HTML/CSS, no chart library)

Each has a title, labeled axes/values, a caption stating the source, and alt text / accessible description.

- **Electricity:** bar chart — 2024: 415 TWh (labeled "estimate") vs 2030: ~945 TWh (labeled "projection, IEA base case"). Caption: "All data centers worldwide, not only AI."
- **Electricity:** US 2030 share — 11.8% reference case shown with the 9.5%–15.3% scenario range (range bar). Caption: "Projection (LBNL / Smith et al., 2026)."
- **Water & lifecycle:** simple lifecycle diagram — Manufacturing (raw materials, energy) → Operation (electricity, water for cooling) → Disposal (e-waste). Source: UNEP 2024.
- **Communities:** a simple timeline for xAI Memphis (Apr 2025 thermal imagery, 30+ turbines without air permits → Jun 2025 notice of intent to sue, turbines removed → Jul 2025 permit for 15 turbines), labeled "According to SELC, a party to the dispute", and a short Janesville timeline/info box (June 2026 vote; guidelines; resident feedback meeting).

### Take Action template

Form fields (all labeled, none required except where noted):
- Your name
- Who you are: student / working professional / other (select)
- Your city or town
- Official's name and title (e.g., "Council Member ___")
- The proposal or concern in your community (required)
- Why it matters to you (required)

As the visitor types, a live preview builds a message that:
- names the proposal/concern and why it matters to the sender;
- asks for (1) public disclosure of expected electricity and water demand, (2) review of pollution impacts, (3) opportunities for community input before development decisions are finalized;
- closes with the sender's name, role, and town.

Buttons: **Copy message** (clipboard, with a visible "Copied" confirmation) and **Open in email** (`mailto:` link with subject and body; no recipient filled in). A short note explains nothing is sent or stored by the site, and suggests how to find their representative (generic wording, e.g., "look up your state legislators or city council members on your city or state government website").

### Analytics

Add Vercel Web Analytics' static-site snippet to every page's `<head>`:

```html
<script>window.va = window.va || function () { (window.vaq = window.vaq || []).push(arguments); };</script>
<script defer src="/_vercel/insights/script.js"></script>
```

The student enables Web Analytics in the Vercel project dashboard. Locally the script 404s harmlessly.

### Sources

The seven citations in the write-up have no URLs. The builder searches for each and links the real page:

- IEA (2025) — Energy and AI report
- Smith et al. (2026) — Lawrence Berkeley National Laboratory US data center energy report
- Zewe (2025) — MIT News article on generative AI's environmental impact
- UNEP (2024) — AI environmental impact issue note
- Ihejirika (2023) — environmental racism explainer (likely NRDC)
- Hilt & Baars (2026) — SELC page on xAI Memphis
- Sopyla (2026) — news article on Janesville data center decision

Any source that can't be confidently matched gets a visible "[link to be verified]" marker on the Sources page and is listed in the hand-off so the group can fix it before submission.

## Visual style (builder's call within these bounds)

Clean and readable: system font stack, comfortable line length (~70ch), generous spacing, one muted accent color (e.g., a deep green or slate blue), light background. Simple top nav that wraps on mobile. No animations, stock imagery, or emoji.

## Deployment

Static deploy to Vercel with no build settings (framework preset "Other", output = repo root). `cleanUrls` optional via `vercel.json`. Who runs the deploy (student via dashboard/CLI, or the builder via CLI on the student's account) is settled at deploy time.

## Calls made during review (builder's/Claude's, not the student's)

- `docs/` is excluded from the deploy via `.vercelignore` (repo root is the site root, so it would otherwise be public).
- The Communities page's "Questions to ask" list draws on the template's three asks plus the case-study text.
- xAI timeline: turbine removal is worded "after the June 2025 notice", not given its own date.
- If a found source's details differ from the write-up, the site keeps the write-up's wording and the mismatch is flagged to the group.

## Left to the builder

- Exact wording of page copy (faithful to the write-up, plain language, short paragraphs).
- Exact colors, spacing, and chart styling within the bounds above.
- Whether graphics are inline SVG or HTML/CSS.
- Verification approach (e.g., open pages in a browser, check links, test the template on mobile width).
