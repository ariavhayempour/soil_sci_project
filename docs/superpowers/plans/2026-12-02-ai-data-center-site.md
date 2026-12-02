# AI's Hidden Footprint — Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** A six-page static HTML site presenting the group's write-up on AI data centers' environmental impact, with a message template, deployed to Vercel.

**Architecture:** Plain HTML pages at the repo root sharing `style.css`; `template.js` holds a pure `buildMessage()` plus DOM wiring for the Take Action page. Tests run with Node's built-in runner (no npm deps): unit tests for `buildMessage`, and a site-check test that parses every page for the shared structure.

**Tech Stack:** HTML5, CSS, vanilla JS, inline SVG, `node --test` (Node 26), Vercel static hosting + Web Analytics.

**Spec:** `docs/superpowers/specs/2026-12-02-ai-data-center-site-design.md` (content source: `docs/project-text.md`)

## Global Constraints

- No facts or numbers beyond `docs/project-text.md`; every caveat listed in the spec's Anti-goals appears on its page.
- No npm dependencies, no build step, no framework, no chart library, no photos, no emoji.
- Site title: `AI's Hidden Footprint: Data Centers & the Environment`; `<title>` = `<Page name> — AI's Hidden Footprint`.
- Footer: `A class project.` + link to `sources.html`. No names/course/university.
- Every page `<head>` contains the Vercel Analytics snippet verbatim from the spec.
- Nav order: Home, Electricity & Emissions, Water & Lifecycle, Communities, Take Action, Sources; current page gets `aria-current="page"`.
- No invented URLs; unconfirmed sources show `[link to be verified]`.
- `.vercelignore` excludes `docs/` and `tests/`.
- The student commits at the end — no commit steps.

## Review Focus

1. Template with optional fields left blank → message must read naturally (no "Dear ,", no dangling "a  from "). Test in Task 2.
2. User text containing `&`, `?`, `#`, newlines → `mailto:` link must encode subject and body correctly. Test in Task 2.
3. Clipboard API unavailable (http, older browser) → Copy falls back to selecting the text and tells the user to copy manually. Handled in Task 2 wiring.
4. Narrow phone width (~360px) → nav wraps, SVG charts scale, no horizontal scroll. Checked in Task 5.
5. Required fields empty → preview shows placeholder brackets like `[your proposal or concern]` rather than blanks, and buttons still work. Test in Task 2.

---

### Task 1: Shared shell — style, Home page, site-check test

**Files:**
- Create: `style.css`, `index.html`, `.vercelignore`, `tests/site.test.mjs`

**Interfaces:**
- Produces: the page shell every later page copies — `<header class="site-header">` (title link + `<nav class="site-nav">`), `<main>`, `<footer class="site-footer">`. CSS classes later pages use: `.callout` (caveats box), `.questions` (questions-to-ask list), `.figure` (graphic + `<figcaption>`), `.cards` (home section cards), `.timeline`.
- `tests/site.test.mjs` exports nothing; it reads `PAGES = ['index.html','electricity.html','water-lifecycle.html','communities.html','take-action.html','sources.html']` and for each existing file asserts: analytics snippet present (`/_vercel/insights/script.js`), `<link rel="stylesheet" href="style.css">`, nav links to all six pages, exactly one `aria-current="page"`, `<title>` ends with `— AI's Hidden Footprint`, footer contains `A class project.`, every `<img>`/`<svg>` has alt / `role="img"` + `aria-label`. Pages not yet created are skipped so the test is green per task; Task 5 flips it to require all six.

- [ ] Step 1: Write `tests/site.test.mjs` per the interface above.
- [ ] Step 2: Run `node --test tests/` — Expected: FAIL (no index.html → actually skipped; add assertion that `index.html` exists so it fails).
- [ ] Step 3: Write `style.css` (system fonts, ~70ch measure, one deep-green accent, responsive wrapping nav, callout/figure/cards/timeline styles) and `index.html` (intro from paragraph 1, audiences, section cards, "Why it matters"). Write `.vercelignore` with `docs/` and `tests/`.
- [ ] Step 4: Run `node --test tests/` — Expected: PASS.

### Task 2: Take Action page and template

**Files:**
- Create: `template.js`, `take-action.html`, `tests/template.test.mjs`

**Interfaces:**
- `buildMessage(fields) -> { subject: string, body: string }` where `fields = { name, role, town, official, proposal, why }` (strings, possibly empty). `role` ∈ `'student' | 'professional' | 'other' | ''`.
- `mailtoHref({subject, body}) -> string` returning `mailto:?subject=...&body=...` with `encodeURIComponent`.
- `template.js` attaches to `window` in the browser and exports via `if (typeof module !== 'undefined') module.exports = {...}` so Node tests can `createRequire` it.
- Form IDs: `f-name, f-role, f-town, f-official, f-proposal, f-why`; preview `#message-preview` (`<textarea readonly>`); buttons `#copy-btn`, `#email-link`; status `#copy-status` (`aria-live="polite"`).

- [ ] Step 1: Write `tests/template.test.mjs`:
  - `body includes the three asks` — body contains `public disclosure of expected electricity and water demand`, `review of pollution impacts`, `opportunities for community input before development decisions are finalized`.
  - `uses proposal and why` — given proposal `the data center proposed at the old GM site`, body contains it and the why text.
  - `blank optional fields read naturally` — all optional empty → body starts with `Dear official,` (or `Dear ` + official when set), contains no `,,`, no `  ` double spaces, no ` from .`
  - `blank required fields use placeholders` — body contains `[your proposal or concern]` and `[why it matters to you]`.
  - `role phrasing` — `student` + town `Madison` → body contains `a student in Madison`.
  - `mailto encodes` — proposal `A & B? #1\nnext` → href contains `%26`, `%3F`, `%23`, `%0A`, starts with `mailto:?subject=`.
- [ ] Step 2: Run `node --test tests/template.test.mjs` — Expected: FAIL (module missing).
- [ ] Step 3: Implement `buildMessage`, `mailtoHref`, and DOM wiring (`input` events update preview + href; copy uses `navigator.clipboard.writeText`, on failure selects the textarea and sets status "Press Ctrl/Cmd+C to copy"). Subject: `Request for transparency on data center development`.
- [ ] Step 4: Write `take-action.html` with labeled form, live preview, buttons, privacy note ("Nothing you type is sent or stored by this site"), and generic advice on finding representatives.
- [ ] Step 5: Run `node --test tests/` — Expected: PASS.

### Task 3: Content pages — Electricity, Water & Lifecycle, Communities

**Files:**
- Create: `electricity.html`, `water-lifecycle.html`, `communities.html`

**Interfaces:** Consumes Task 1 shell and CSS classes. Inline citations link to `sources.html#<id>` with ids `iea-2025, smith-2026, zewe-2025, unep-2024, ihejirika-2023, hilt-baars-2026, sopyla-2026`.

Each page follows the spec's page pattern (intro, explanation, labeled graphic(s), caveats `.callout`, `.questions` list, citations). Graphics as specified: electricity bar chart (415 TWh 2024 estimate / ~945 TWh 2030 projection, caption "All data centers worldwide, not only AI"), US 2030 range bar (9.5%–15.3%, marker at 11.8%), lifecycle diagram (Manufacturing → Operation → Disposal), xAI timeline labeled "According to SELC, a party to the dispute", Janesville info box.

- [ ] Step 1: Write the three pages.
- [ ] Step 2: Run `node --test tests/` — Expected: PASS.
- [ ] Step 3: Grep each caveat phrase from the spec's Anti-goals list across the pages — Expected: each present on its page.

### Task 4: Sources page

**Files:**
- Create: `sources.html`

- [ ] Step 1: Web-search each of the seven citations; record the confirmed URL or mark unconfirmed.
- [ ] Step 2: Write `sources.html` with one `<li id="...">` per source (ids from Task 3), APA-style text matching the write-up, link, and `[link to be verified]` where unconfirmed.
- [ ] Step 3: Run `node --test tests/` — Expected: PASS; `grep -o 'href="sources.html#[a-z0-9-]*"' *.html` ids all exist in sources.html.

### Task 5: Whole-site verification and deploy

- [ ] Step 1: Flip the site test to require all six pages; run `node --test tests/` — Expected: PASS.
- [ ] Step 2: Serve locally (`python3 -m http.server`), open each page in a browser at 1280px and 375px; check nav, charts, no horizontal scroll, template copy/email.
- [ ] Step 3: Deploy a preview with `vercel` CLI only with the student's go-ahead; otherwise give deploy instructions (Framework "Other", no build command, root output; enable Web Analytics in dashboard).
