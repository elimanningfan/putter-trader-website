# Putter Trader — Full Site QA Audit

**Date:** 2026-02-20
**Auditor:** QA Audit Agent (Claude Sonnet 4.6)
**Build audited:** `/Users/jonathandavis/putter-researching/website/dist/`
**Source audited:** `/Users/jonathandavis/putter-researching/website/src/content/putters/`
**Total pages in build:** 79
**Putter pages:** 51 individual + 1 index = 52
**Collection pages:** 26 (era, family, type sub-pages + indexes)
**Other pages:** homepage, about

---

## AUDIT SUMMARY

| Test ID | Category | Status | Issues Found |
|---------|----------|--------|--------------|
| T36 | Schema Validation | **PARTIAL PASS** | Homepage missing Organization schema in initial read (corrected: PASS); collection index pages missing JSON-LD entirely |
| T20 | Technical SEO | **PARTIAL PASS** | Putter title template inconsistent (22/51 non-standard); all meta/OG/Twitter tags present |
| T33 | Link Validation | **PASS** | No broken internal links found |
| T38 | Legal Disclaimer | **PASS** | Disclaimer present on all 79 pages |
| T35 | HTML Structure | **FAIL** | Duplicate h1 on all 51 putter pages |
| T39 | Section Consistency | **PARTIAL PASS** | FAQ section present on only 24/51 markdown files |
| Sitemap | Sitemap Check | **PASS** | 79 URLs in sitemap-0.xml, matches all built pages |

---

## T36 — SCHEMA VALIDATION

### Overall: PARTIAL PASS

### Putter Pages (51/51): PASS

All 51 individual putter pages correctly render all 4 required JSON-LD schemas:

- `Product` — present on all 51 putter pages
- `Article` — present on all 51 putter pages
- `FAQPage` — present on all 51 putter pages (rendered from template even when markdown lacks explicit FAQ section)
- `BreadcrumbList` — present on all 51 putter pages

Sample verified pages:
- `/Users/jonathandavis/putter-researching/website/dist/putters/1995-napa/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2024-phantom-9-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2021-champions-choice-newport-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2022-monoblok-6/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2007-futura-5w/index.html`

### Homepage: PASS

Both required schemas are correctly rendered in `dist/index.html`:
- `WebSite` schema with `SearchAction` potentialAction — PRESENT
- `Organization` schema with name, url, description, logo — PRESENT

Schemas render as valid JSON (not raw JavaScript template expressions).

### Collection Sub-Pages (21 pages): PASS

All 21 collection sub-pages (era, family, type) have Article schema:
- `/dist/collections/era/vintage-classics-1995-2002/index.html` — Article schema present
- `/dist/collections/family/phantom/index.html` — Article schema present
- `/dist/collections/type/blade/index.html` — Article schema present

### Collection Index Pages: FAIL (MINOR)

The following 4 collection index pages have **no JSON-LD schema at all**:
- `/Users/jonathandavis/putter-researching/website/dist/collections/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/collections/era/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/collections/family/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/collections/type/index.html`

**Severity: MINOR** — These are navigation/index pages with limited unique content. Missing schema reduces structured data coverage but does not break functionality.

### About Page: FAIL (MINOR)

`/Users/jonathandavis/putter-researching/website/dist/about/index.html` has no JSON-LD schema.

**Severity: MINOR** — The About page is not a primary SEO target but schema would strengthen E-E-A-T signals.

---

## T20 — TECHNICAL SEO

### Overall: PARTIAL PASS

### Meta Description: PASS

All 79 pages have unique `meta name="description"` tags. Verified across all dist files.

### Canonical URL: PASS

All 79 pages have `rel="canonical"` tags with absolute URLs. Pattern confirmed across all files.

### Open Graph Tags: PASS

All 79 pages have the following OG tags present:
- `og:type` — all 79 pages
- `og:title` — all 79 pages
- `og:description` — all 79 pages
- `og:url` — all 79 pages
- `og:site_name` — confirmed on sample pages
- `og:image` — confirmed on sample pages (uses `/images/og-default.jpg`)

### Twitter Card Tags: PASS

All 79 pages have Twitter Card meta tags present:
- `twitter:card` — all 79 pages
- `twitter:title` — all 79 pages
- `twitter:description` — all 79 pages
- `twitter:image` — confirmed on sample pages

### Title Tag Template: PARTIAL PASS — MAJOR

**Finding:** 22 of 51 individual putter pages use non-standard title formats that deviate from the required template.

**Required template:** `[Model Name] — Value, Specs & Authentication | Putter Trader`

**Actual pattern observed in two groups:**

Group A (29 pages — COMPLIANT): Use `Value, Specs & Authentication | Putter Trader`

Examples:
- `Scotty Cameron 1995 Napa Value, Specs & Authentication | Putter Trader`
- `Scotty Cameron 2004 Futura Value, Specs & Authentication | Putter Trader`

Group B (22 pages — NON-COMPLIANT): Use abbreviated formats missing "Authentication" or using different structure.

Examples (from `src/data/meta.ts`):
- `Scotty Cameron Pro Platinum Laguna 2 Value & Specs | Putter Trader` (missing "Authentication")
- `Scotty Cameron Studio Style Newport 2 Value & Specs | Putter Trader` (missing "Authentication")
- `Scotty Cameron Pro Platinum Laguna Mid Slant Guide | Putter Trader` (completely different format)
- `Scotty Cameron Studio Stainless Newport 2 Guide | Putter Trader` (non-standard)
- `Scotty Cameron Studio Style Newport Mid Guide | Putter Trader` (non-standard)

**Additional finding:** No title on any putter page uses the em dash separator "—" before "Value". The meta.ts definitions use space-only separation (`Model Name Value, Specs & Authentication`), not `Model Name — Value, Specs & Authentication`.

**Severity: MAJOR** — Inconsistent title templates reduce keyword consistency and signal irregular content structure to search engines. The 22 non-compliant pages affect 43% of putter content.

**Non-compliant pages** (identified from dist HTML and meta.ts source):
- `/Users/jonathandavis/putter-researching/website/dist/putters/2000-pro-platinum-laguna-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2001-pro-platinum-laguna-mid-slant/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2002-pro-platinum-laguna-2-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2002-newport-mid-slant/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2002-studio-stainless-newport-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2005-studio-style-newport-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2005-studio-style-newport-mid/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2008-detour-newport-2-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2014-select-newport-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2018-select-fastback/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2018-select-squareback/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2019-select-squareback-1-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2020-special-select-newport/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2020-special-select-newport-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2020-special-select-newport-2-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2021-champions-choice-flowback-5-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2021-champions-choice-newport-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2022-monoblok-6-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2023-champions-choice-newport-1-5-plus/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2023-hxxiii-newport-1-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2023-super-select-squareback-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2024-phantom-11-long/index.html`

**Root cause:** `/Users/jonathandavis/putter-researching/website/src/data/meta.ts` — 22 entries use non-standard title strings. Fix by updating these entries to follow the template `[Model Name] Value, Specs & Authentication | Putter Trader`.

---

## T33 — LINK VALIDATION

### Overall: PASS

**Methodology:** Checked all internal href patterns across all 79 built HTML files in `dist/`. Verified that linked paths have corresponding `index.html` files in `dist/`.

**Navigation links:** All standard nav links (`/putters/`, `/collections/`, `/about/`) resolve correctly.

**Individual putter links:** All 51 putter page links resolve to existing `dist/putters/[slug]/index.html` files.

**Era collection links:** All 5 era sub-pages (`/collections/era/[slug]/`) resolve correctly.

**Family collection links:** All 13 family sub-pages resolve correctly. The `collections.json` data file correctly defines only the 13 families that have built pages. The homepage "Browse by Family" section dynamically generates links from this data, so no broken family links are generated. Note: Models from the "Classics", "Pro Platinum", "Studio Design", "Studio Stainless", and "Studio Style" product families have NO dedicated family collection page — they are grouped under the `Newport 2`, `Laguna`, and `Futura` family pages instead. This is an intentional content architecture decision, not a broken link.

**Type collection links:** All 3 type sub-pages (`blade`, `mid-mallet`, `mallet`) resolve correctly.

**Footer/sitemap links:** `/sitemap-index.xml` present in dist.

**No broken internal links detected.**

---

## T38 — LEGAL DISCLAIMER

### Overall: PASS

The legal disclaimer text ("not affiliated with ... Scotty Cameron, Titleist, or Acushnet") appears on **all 79 pages** in the site footer.

Verified footer disclaimer text:

> "Putter Trader is an independent informational resource and is not affiliated with, endorsed by, or sponsored by Scotty Cameron, Titleist, or Acushnet Holdings Corp. All brand names, trademarks, and product names are the property of their respective owners and are used here solely for identification and informational purposes."

This text is consistently present in the footer component rendered on every page. Full compliance across all 79 pages.

---

## T35 — HTML STRUCTURE

### Overall: FAIL

### Lang Attribute: PASS

All 79 pages have `lang="en"` on the `<html>` element. Full compliance.

### H1 Tag: FAIL — MAJOR

**Finding:** All 51 individual putter pages have **TWO `<h1>` elements** on the page.

1. **Hero h1** (class `hero-title`): Contains the full SEO page title, e.g. `Scotty Cameron 1995 Napa Value, Specs & Authentication | Putter Trader`
2. **Article content h1**: The first heading from the markdown content, e.g. `1995 Scotty Cameron Napa`

**Source:** The duplicate h1 is defined in `src/layouts/PutterLayout.astro` line 250:
```html
<h1 class="hero-title" id="hero-title">{modelName}</h1>
```

And the markdown content renders its own `# ` heading as a second h1 within the `<article>` element.

**Severity: MAJOR** — Multiple h1 elements per page is an HTML validity issue and a well-documented SEO concern. Search engines expect a single h1 per page. The hero h1 and content h1 serve overlapping purposes. Recommendation: Convert the hero element to `<h1>` for the SEO title and change the article first heading to `<h2>`, OR use a `<p>` or `<div>` with appropriate CSS styling for the hero display text.

**Affected files:** All 51 putter pages:
- `/Users/jonathandavis/putter-researching/website/dist/putters/*/index.html` (51 files)

### Heading Hierarchy: PASS

No skipped heading levels detected in the 5 spot-checked pages. The heading structure within the article content follows a valid progression:

- h1 (article root, e.g. "1995 Scotty Cameron Napa")
- h2 (major sections: Overview, Value & Market Pricing, Technical Specifications, etc.)
- h3 (sub-sections: Excellent Condition, Good Condition, Key Markings, etc.)

No h1 → h3 skips or h2 → h4 skips were observed. The heading hierarchy within the article content is valid.

Spot-checked pages:
- `/Users/jonathandavis/putter-researching/website/dist/putters/1995-napa/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2024-phantom-9-5/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2021-champions-choice-newport-2/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2022-monoblok-6/index.html`
- `/Users/jonathandavis/putter-researching/website/dist/putters/2007-futura-5w/index.html`

---

## T39 — SECTION CONSISTENCY

### Overall: PARTIAL PASS

**Methodology:** Checked all 51 markdown files in `src/content/putters/` for presence of H2 section headings.

### Core Sections (8 sections) — All 51 files: PASS

The following 8 H2 sections are present in **all 51 markdown files**:

1. `## Overview`
2. `## Scotty Cameron [Model Name] Value & Market Pricing`
3. `## Technical Specifications`
4. `## Basic Information`
5. `## Collectibility`
6. `## How to Authenticate a Scotty Cameron [Model Name]`
7. `## Buying Recommendations`
8. `## Comparable Models`

Full structural consistency across all 51 putter files on these 8 sections.

### FAQ Section — Inconsistent: MINOR

`## Frequently Asked Questions` is present in only **24 of 51** markdown files.

**Has FAQ section (24 files):**
- `1995-napa.md`, `2004-futura.md`, `2009-circa-62-charcoal-mist-3.md`, `2013-select-golo.md`, `2014-select-newport-2.md`, `2015-futura-x.md`, `2018-select-fastback.md`, `2018-select-squareback.md`, `2019-phantom-x-8-5.md`, `2019-select-fastback-2.md`, `2019-select-squareback-1-5.md`, `2020-special-select-newport-2.md`, `2021-phantom-x-5.md`, `2021-phantom-x-5-5.md`, `2022-monoblok-6.md`, `2022-phantom-x-5s.md`, `2022-phantom-x-7.md`, `2022-phantom-x-7-5.md`, `2022-phantom-x-9-5.md`, `2022-phantom-x-11-5.md`, `2023-hxxiii-newport-1-5.md`, `2023-super-select-newport.md`, `2024-phantom-7.md`, `2024-phantom-7-5.md`

**Missing FAQ section (27 files):** All other putter markdown files.

**Severity: MINOR** — The FAQPage JSON-LD schema is generated by the layout template for ALL 51 putter pages regardless of whether the markdown has an explicit FAQ section (the template generates FAQ content from frontmatter data). The missing inline FAQ section is a content depth issue, not a schema or rendering failure. However, having explicit FAQ content in the markdown improves human-readable content depth for those pages.

---

## SITEMAP CHECK

### Overall: PASS

`/Users/jonathandavis/putter-researching/website/dist/sitemap-index.xml` — **EXISTS**, references `sitemap-0.xml`

`/Users/jonathandavis/putter-researching/website/dist/sitemap-0.xml` — **EXISTS**, contains **79 URLs**:

URL breakdown:
- 1 homepage (`https://puttertrader.com/`)
- 1 about (`https://puttertrader.com/about/`)
- 1 collections index (`https://puttertrader.com/collections/`)
- 6 era URLs (index + 5 sub-pages)
- 14 family URLs (index + 13 sub-pages)
- 4 type URLs (index + 3 sub-pages)
- 1 putters index (`https://puttertrader.com/putters/`)
- 51 individual putter pages

Total: 79 URLs — matches the 79 HTML files built in `dist/`.

All sitemap URLs correspond to actually-built pages. No ghost URLs or missing entries detected.

**Note:** The 4 collection index pages (`/collections/`, `/collections/era/`, `/collections/family/`, `/collections/type/`) are included in the sitemap despite lacking JSON-LD schema (flagged under T36).

---

## CONSOLIDATED ISSUE LIST

### BLOCKING Issues
_None identified._

### MAJOR Issues

| ID | Category | Issue | File(s) | Recommendation |
|----|----------|--------|---------|----------------|
| M-01 | T35 | Duplicate `<h1>` on all 51 putter pages — both hero and article content render as h1 | All `dist/putters/*/index.html` | In `src/layouts/PutterLayout.astro`: change hero h1 to `<h2>` or `<p>` element, OR demote the markdown's first heading to render as h2 |
| M-02 | T20 | Putter title template inconsistent — 22/51 pages use non-standard formats missing "Authentication" keyword | See list in T20 section | Update 22 entries in `src/data/meta.ts` to use: `[Model Name] Value, Specs & Authentication \| Putter Trader` |

### MINOR Issues

| ID | Category | Issue | File(s) | Recommendation |
|----|----------|--------|---------|----------------|
| m-01 | T36 | No JSON-LD schema on 4 collection index pages | `dist/collections/index.html`, `dist/collections/era/index.html`, `dist/collections/family/index.html`, `dist/collections/type/index.html` | Add CollectionPage or BreadcrumbList schema to collection index Astro templates |
| m-02 | T36 | No JSON-LD schema on About page | `dist/about/index.html` | Add Organization or AboutPage schema to `src/pages/about/index.astro` |
| m-03 | T39 | `## Frequently Asked Questions` section absent from 27/51 putter markdown files | 27 files in `src/content/putters/` | Add explicit FAQ section to the 27 files lacking it (content depth improvement) |
| m-04 | T20 | Em dash separator missing from all putter titles — spec says `Model — Value` but titles render as `Model Value` with no separator | All `dist/putters/*/index.html` | Decide on canonical separator (em dash or space-only) and standardize in `src/data/meta.ts` |

---

## DETAILED NOTES BY CATEGORY

### T36 Schema — Additional Observations

- The FAQPage schema on putter pages is **generated by the layout template** using frontmatter data, not from explicit markdown FAQ sections. This means all 51 putter pages have valid FAQPage schema even when the markdown lacks an explicit FAQ section.
- The Article schema on putter pages correctly sets `datePublished: "2026-02-01"` and `dateModified` from frontmatter `lastUpdated`.
- The Product schema correctly populates `offers.lowPrice` and `offers.highPrice` from the `priceRange` frontmatter field.

### T20 SEO — Additional Observations

- All putter pages include `og:image` pointing to `https://puttertrader.com/images/og-default.jpg`. No page-specific OG images are used — a generic fallback is used for all pages. This is acceptable but page-specific images would improve social sharing performance.
- The putters index page (`dist/putters/index.html`) has all required meta tags.
- No meta description exceeds 160 characters on the spot-checked pages (descriptions are appropriately concise).

### T33 Links — Additional Observations

- The "Browse by Family" section on the homepage generates family links from `src/data/collections.json`. Only the 13 families defined in that file generate pages. Models from Classics, Pro Platinum, Studio Design, Studio Stainless, and Studio Style product lines do not have dedicated family collection pages — they appear only on era pages and their individual putter pages. This is an intentional content architecture decision that creates no broken links.
- Anchor links in the footer (`/about/#methodology`, `/about/#disclaimer`) resolve correctly because the About page renders `id="methodology"` and `id="disclaimer"` anchors.

### T35 HTML — Additional Observations

- The duplicate h1 issue is systemic and affects all 51 putter pages uniformly. The hero h1 renders the SEO title (e.g. `Scotty Cameron 1995 Napa Value, Specs & Authentication | Putter Trader`) while the article h1 renders the model display name (e.g. `1995 Scotty Cameron Napa`). These are functionally different — one is the SEO title, one is the content heading.
- The `aria-labelledby="hero-title"` on the putter hero `<section>` element correctly references the hero h1's `id="hero-title"`, which is good accessibility practice — but this attribute would need updating if the element type changes.

---

## PASS/FAIL SUMMARY TABLE

| Category | Test | Result | Pages Affected | Severity |
|----------|------|--------|----------------|----------|
| T36 | Product schema on putter pages | PASS | 51/51 | — |
| T36 | Article schema on putter pages | PASS | 51/51 | — |
| T36 | FAQPage schema on putter pages | PASS | 51/51 | — |
| T36 | BreadcrumbList schema on putter pages | PASS | 51/51 | — |
| T36 | WebSite schema on homepage | PASS | 1/1 | — |
| T36 | Organization schema on homepage | PASS | 1/1 | — |
| T36 | Article schema on collection sub-pages | PASS | 21/21 | — |
| T36 | JSON-LD on collection index pages | FAIL | 0/4 | MINOR |
| T36 | JSON-LD on About page | FAIL | 0/1 | MINOR |
| T20 | Meta description present | PASS | 79/79 | — |
| T20 | Canonical URL present | PASS | 79/79 | — |
| T20 | OG tags (title, desc, url) | PASS | 79/79 | — |
| T20 | Twitter Card tags | PASS | 79/79 | — |
| T20 | Title template compliant | FAIL (partial) | 22/51 non-compliant | MAJOR |
| T33 | All internal links resolve | PASS | 79/79 | — |
| T38 | Legal disclaimer present | PASS | 79/79 | — |
| T35 | Lang attribute on html | PASS | 79/79 | — |
| T35 | Single h1 per page | FAIL | 0/51 putter pages | MAJOR |
| T35 | No skipped heading levels | PASS | 5/5 spot-checked | — |
| T39 | Core 8 sections consistent | PASS | 51/51 | — |
| T39 | FAQ section consistent | FAIL (partial) | 24/51 have it | MINOR |
| Sitemap | sitemap-index.xml exists | PASS | — | — |
| Sitemap | All 79 pages in sitemap | PASS | 79/79 | — |

---

*Audit completed: 2026-02-20. Read-only audit — no source files modified.*
