# Content Accuracy Audit — T43
**Date:** 2026-02-20
**Auditor:** Claude (automated spot-check)
**Scope:** 10 putter pages — source markdown vs. rendered HTML
**Constraint:** Read-only audit; no source or dist files were modified.

---

## Methodology

For each of the 10 putters, the following were verified:

1. **Price range** — `priceRange` frontmatter value matches the hero price display in the rendered HTML
2. **H1 title** — Article body H1 renders the correct putter name
3. **Key sections present** — Market Value, Technical Specifications, Authentication, Buying Recommendations, Comparable Models all appear in the rendered HTML
4. **Content integrity** — No obviously garbled or truncated content
5. **Comparable Models links** — Where the source markdown contains `[text](/putters/slug/)` hyperlinks, those render as `<a href="/putters/...">` tags in the HTML

**Files compared:**
- Source: `/Users/jonathandavis/putter-researching/website/src/content/putters/[slug].md`
- Rendered: `/Users/jonathandavis/putter-researching/website/dist/putters/[slug]/index.html`

---

## Results Summary

| # | Putter | Price Match | H1 | Sections | Links | Overall |
|---|--------|-------------|-----|----------|-------|---------|
| 1 | 1995-napa | PASS | PASS | PASS | N/A | **FAIL** |
| 2 | 2014-select-newport-2 | PASS | PASS | PASS | N/A | **PASS** |
| 3 | 2020-special-select-newport-2 | PASS | PASS | PASS | PASS | **FAIL** |
| 4 | 2022-phantom-x-5s | PASS | PASS | PASS | PASS | **PASS** |
| 5 | 2024-phantom-9-5 | PASS | PASS | PASS | PASS | **PASS** |
| 6 | 2009-circa-62-charcoal-mist-3 | PASS | PASS | PASS | N/A | **FAIL** |
| 7 | 2021-champions-choice-newport-2 | PASS | PASS | PASS | PASS | **PASS** |
| 8 | 2004-futura | PASS | PASS | PASS | PASS | **PASS** |
| 9 | 2023-super-select-squareback-2 | PASS | PASS | PASS | PASS | **PASS** |
| 10 | 2015-golo-5 | PASS | PASS | PASS | N/A | **PASS** |

**Links column:** "N/A" means the source markdown's Comparable Models section contains no hyperlinks (plain text only); there was nothing to verify for link rendering.

**Overall: 7 PASS / 3 FAIL**

---

## Detailed Per-Putter Findings

---

### 1. 1995-napa — FAIL

**Source:** `src/content/putters/1995-napa.md`
**HTML:** `dist/putters/1995-napa/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$630-$828` matches hero display `$630-$828` |
| H1 title | PASS | Renders as "1995 Scotty Cameron Napa" |
| Sections | PASS | Market Value, Technical Specifications, Authentication, Buying Recommendations, Comparable Models all present |
| Content integrity | FAIL | FAQ contains price range error (see Issue 1a) |
| Comparable Models links | N/A | Source has no hyperlinks in this section; HTML body renders plain text correctly |

**Issue 1a — FAQ price range error (CONTENT ERROR in source, faithfully rendered):**

The FAQ answer states: *"In Good condition it typically sells for $630–$828."*
The Excellent condition range is $630–$828. The Good condition range (from the source body) is $450–$630. The FAQ answer uses the wrong tier label, attributing the Excellent range to the Good condition tier. This error originates in the source markdown and is reproduced faithfully in the HTML.

**Observation — Comparable Models (plain text):**

The source Comparable Models section names Sonoma, Coronado, and TeI3 Newport 2 as plain text without hyperlinks. The rendered HTML body section matches this correctly. The auto-generated "Related Putters" widget below the article links to era-matched models (Pro Platinum, Studio Stainless) which are different from the models named in the article body. This is a design/data distinction, not a rendering error.

---

### 2. 2014-select-newport-2 — PASS

**Source:** `src/content/putters/2014-select-newport-2.md`
**HTML:** `dist/putters/2014-select-newport-2/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$250-$316` matches hero display `$250-$316` |
| H1 title | PASS | Renders as "2014 Scotty Cameron Select Newport 2" |
| Sections | PASS | All five key sections present |
| Content integrity | PASS | No garbled or truncated content observed |
| Comparable Models links | N/A | Source has no hyperlinks in this section; HTML body renders plain text correctly |

No issues found. The Related Putters widget renders clickable links to algorithmically matched models.

---

### 3. 2020-special-select-newport-2 — FAIL

**Source:** `src/content/putters/2020-special-select-newport-2.md`
**HTML:** `dist/putters/2020-special-select-newport-2/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$275-$310` matches hero display `$275-$310` |
| H1 title | PASS | Renders as "2020 Scotty Cameron Special Select Newport 2" |
| Sections | PASS | All five key sections present |
| Content integrity | FAIL | Data confidence mismatch within source (see Issue 3a) |
| Comparable Models links | PASS | `[2020 Special Select Newport](/putters/2020-special-select-newport/)` → `<a href="/putters/2020-special-select-newport/">` ✓; additional links also verified |

**Issue 3a — dataConfidence mismatch (CONTENT ERROR in source, faithfully rendered):**

The frontmatter specifies `dataConfidence: "MEDIUM"`. The sidebar confidence badge renders "Medium Confidence" — correctly reflecting the frontmatter. However, the Overview section body text states *"with HIGH confidence pricing."* These two signals conflict within the same page. The HTML faithfully renders both the frontmatter value (Medium) and the body text (HIGH), making the page internally contradictory to a reader.

**Source of truth:** The frontmatter `dataConfidence` field should be considered authoritative. The body text claim of HIGH confidence is inconsistent.

---

### 4. 2022-phantom-x-5s — PASS

**Source:** `src/content/putters/2022-phantom-x-5s.md`
**HTML:** `dist/putters/2022-phantom-x-5s/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$300-$350` matches hero display `$300-$350` |
| H1 title | PASS | Renders as "2022 Scotty Cameron Phantom X 5s" |
| Sections | PASS | All five key sections present |
| Content integrity | PASS | No garbled or truncated content observed |
| Comparable Models links | PASS | `[2022 Phantom X 7.5](/putters/2022-phantom-x-7-5/)` → `<a href="/putters/2022-phantom-x-7-5/">` ✓; additional links also verified |

No issues found. Sidebar confidence badge renders "High Confidence" consistent with frontmatter `dataConfidence: "HIGH"`.

---

### 5. 2024-phantom-9-5 — PASS

**Source:** `src/content/putters/2024-phantom-9-5.md`
**HTML:** `dist/putters/2024-phantom-9-5/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$325-$360` matches hero display `$325-$360` |
| H1 title | PASS | Renders as "2024 Scotty Cameron Phantom 9.5" |
| Sections | PASS | All five key sections present |
| Content integrity | PASS | No garbled or truncated content observed |
| Comparable Models links | PASS | `[2024 Phantom 9](/putters/2024-phantom-9/)` and other links render as `<a href="/putters/...">` tags ✓ |

No issues found.

---

### 6. 2009-circa-62-charcoal-mist-3 — FAIL

**Source:** `src/content/putters/2009-circa-62-charcoal-mist-3.md`
**HTML:** `dist/putters/2009-circa-62-charcoal-mist-3/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$300-$410` matches hero display `$300-$410` |
| H1 title | PASS | Renders as "2009 Scotty Cameron Circa 62 Charcoal Mist No. 3" |
| Sections | PASS | All five key sections present |
| Content integrity | FAIL | Meta description incorrectly identifies putter type (see Issue 6a) |
| Comparable Models links | N/A | Source has no hyperlinks in this section; HTML body renders plain text correctly |

**Issue 6a — Incorrect putter type in meta description (TEMPLATE/GENERATION ERROR):**

The HTML `<meta name="description">` and the introductory description text both refer to this putter as *"this 2009 mallet putter."* The source frontmatter specifies `type: "blade"`. The hero section badge correctly renders "Blade." The meta description and introductory text are inconsistent with the correct type and with the hero badge on the same page.

This is likely a template generation error where a mallet description template was applied to a blade putter, or the `type` field was populated incorrectly in the description generation step.

---

### 7. 2021-champions-choice-newport-2 — PASS

**Source:** `src/content/putters/2021-champions-choice-newport-2.md`
**HTML:** `dist/putters/2021-champions-choice-newport-2/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$600-$700` matches hero display `$600-$700` |
| H1 title | PASS | Renders as "2021 Scotty Cameron Champions Choice Newport 2 Buttonback" |
| Sections | PASS | All five key sections present |
| Content integrity | PASS | No garbled or truncated content observed |
| Comparable Models links | PASS | `[2020 Special Select Newport 2](/putters/2020-special-select-newport-2/)` → `<a href="/putters/2020-special-select-newport-2/">` ✓; additional links also verified |

No issues found.

---

### 8. 2004-futura — PASS

**Source:** `src/content/putters/2004-futura.md`
**HTML:** `dist/putters/2004-futura/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$180-$280` matches hero display `$180-$280` |
| H1 title | PASS | Renders as "2004 Scotty Cameron Futura" |
| Sections | PASS | All five key sections present |
| Content integrity | PASS | No garbled or truncated content observed |
| Comparable Models links | PASS | `[2002 Studio Design 2](/putters/2002-studio-design-2/)` → `<a href="/putters/2002-studio-design-2/">` ✓ |

No issues found.

---

### 9. 2023-super-select-squareback-2 — PASS

**Source:** `src/content/putters/2023-super-select-squareback-2.md`
**HTML:** `dist/putters/2023-super-select-squareback-2/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$285-$335` matches hero display `$285-$335` |
| H1 title | PASS | Renders as "2023 Scotty Cameron Super Select Squareback 2" |
| Sections | PASS | All five key sections present |
| Content integrity | PASS | No garbled or truncated content observed |
| Comparable Models links | PASS | `[2023 Super Select Newport](/putters/2023-super-select-newport/)` and other links render correctly ✓ |

No issues found.

---

### 10. 2015-golo-5 — PASS

**Source:** `src/content/putters/2015-golo-5.md`
**HTML:** `dist/putters/2015-golo-5/index.html`

| Check | Result | Detail |
|-------|--------|--------|
| Price range | PASS | Source `$225-$275` matches hero display `$225-$275` |
| H1 title | PASS | Renders as "2015 Scotty Cameron GoLo 5" |
| Sections | PASS | All five key sections present |
| Content integrity | PASS | No garbled or truncated content observed |
| Comparable Models links | N/A | Source has no hyperlinks in this section (names GoLo 3, GoLo S5, GoLo 6/7, Futura X as plain text); HTML body renders plain text correctly |

No issues found. The auto-generated Related Putters widget below the article renders clickable links to era/family matched models. The absence of inline comparable links in the article body matches the source content exactly.

---

## Issues Requiring Action

### High Priority

**Issue 6a — 2009-circa-62-charcoal-mist-3: Meta description calls a blade putter a "mallet"**

- **Location:** `dist/putters/2009-circa-62-charcoal-mist-3/index.html` meta description and introductory page description text
- **Error:** Text reads "this 2009 mallet putter"; frontmatter `type: "blade"`; hero badge shows "Blade" correctly
- **Impact:** SEO meta description surfaces incorrect putter type to search engines and link previews. Contradicts the hero badge on the same page.
- **Fix:** Correct the description field in the source markdown or fix the template that generates description text from the `type` frontmatter field. Rebuild.

### Medium Priority

**Issue 1a — 1995-napa: FAQ incorrectly attributes Excellent price range to Good condition**

- **Location:** `src/content/putters/1995-napa.md` FAQ section; rendered at `dist/putters/1995-napa/index.html`
- **Error:** FAQ answer body states "In Good condition it typically sells for $630–$828." The $630–$828 range is the Excellent condition range. Good condition range is $450–$630.
- **Impact:** Buyers reading the FAQ will receive incorrect pricing guidance for a vintage putter worth $450–$828 depending on condition.
- **Fix:** Correct the FAQ answer in `src/content/putters/1995-napa.md`. Rebuild.

**Issue 3a — 2020-special-select-newport-2: dataConfidence contradicts body text**

- **Location:** `src/content/putters/2020-special-select-newport-2.md` Overview section; rendered at `dist/putters/2020-special-select-newport-2/index.html`
- **Error:** Frontmatter `dataConfidence: "MEDIUM"` conflicts with Overview body text "with HIGH confidence pricing." Sidebar renders "Medium Confidence."
- **Impact:** Internal page contradiction; a reader sees conflicting confidence signals on the same page.
- **Fix:** Either update the frontmatter to `dataConfidence: "HIGH"` if the body text is accurate, or correct the body text to say "medium confidence pricing." Rebuild.

---

## Systemic Observations (Not Per-Putter Errors)

**Sidebar pricing card — Good and Project tiers always display "See report"**

Across all 10 audited pages, the sidebar pricing card shows a dollar figure only for the Excellent condition tier (sourced from the `priceRange` frontmatter). The Good and Project tiers display "See report" regardless of whether the source body contains multi-tier pricing data. This is a known design constraint: the frontmatter `priceRange` field captures only the Excellent range, so the sidebar cannot display the other tiers. This is a product/design decision, not a per-page content rendering error. Noted here for completeness.

**Comparable Models — plain text vs. hyperlinks inconsistency across pages**

Four of the 10 audited source files have no hyperlinks in their Comparable Models sections (1995-napa, 2014-select-newport-2, 2009-circa-62-charcoal-mist-3, 2015-golo-5). Six files do include hyperlinks. The HTML renders faithfully in all cases. However, readers of the four plain-text pages have no clickable path to the named comparable models from the article body. The auto-generated Related Putters widget at the bottom of each page partially compensates but links to algorithmically matched models, not necessarily the same models named in the text. Consider adding hyperlinks to the comparable models in the four plain-text source files.

**Related Putters widget — algorithmic matching vs. editorial Comparable Models**

The auto-generated Related Putters widget (`.comparable-wrapper`) appears on all audited pages and links to models matched by era, family, and type. These links are not derived from the editorial Comparable Models section in the article body. On some pages (e.g., 1995-napa), the widget links to models that are not the same as those named in the article's Comparable Models section. This is not an error but a potential source of confusion for readers. Worth reviewing whether the algorithmic matching produces sufficiently relevant suggestions for vintage putters.

---

## Audit Completion

- **Pages audited:** 10 of 51
- **Pages passing all checks:** 7
- **Pages with content errors:** 3
- **Total distinct issues requiring fixes:** 3
- **Systemic observations:** 3 (design decisions or cross-page patterns, no individual page errors)
