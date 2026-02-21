# Cross-Putter Consistency Audit
**Audited:** All 51 finalized reports
**Audit date:** February 20, 2026
**Gold standard reference:** `./report-output/1995-napa/final/1995-napa.md`

---

## Section Structure

### H2 Section Order
All 51 reports follow the required H2 structure in exact order:
1. Overview
2. Current Market Value
3. Technical Specifications
4. Basic Information
5. Collectibility
6. Authentication
7. Buying Recommendations
8. Comparable Models

**Result: PASS — 51/51 reports compliant.**

---

### H3 Subsection Structure

**Standard pattern (49 of 51 reports):**
- Current Market Value: Excellent Condition | Good Condition | Project Condition | What Affects This Model's Value
- Basic Information: Distinctive Cosmetic Features
- Collectibility: Rarity | Notable Professional Usage | Special Variations | Historical Significance
- Authentication: Key Markings & Stampings | Counterfeit Indicators | Serial Number
- Buying Recommendations: Fair Price Benchmarks | Condition Issues to Watch For | Custom Shop Restoration Potential | Is This Putter Right for You?
- Comparable Models: Similar Scotty Cameron Models | Comparison to Current Lineup

**Non-standard pricing subsections (4 reports — legitimate deviations):**

| Slug | Deviation | Reason |
|------|-----------|--------|
| `2005-studio-style-newport-2` | "Standard Stainless — Excellent/Good/Project Condition" + "GSS (German Stainless Steel) Sub-Variant — Separate Pricing Tier" | Model has two distinct material variants with separate market tiers |
| `2013-california-del-mar` | "Standard Right-Hand Model" + "Special Variant Pricing (Separate from Standard Model)" | High-data model with well-documented sub-variants (1st of 500, Sea Mist) requiring separate treatment |
| `2022-monoblok-6-5` | "Right-Handed, Pre-Owned" + "Right-Handed, New/Sealed" + "Left-Handed (Any Condition)" | 70% of dataset uses Best Offer format; condition-tier separation is not meaningful; LH commands distinct premium |
| `2022-phantom-x-9-5` | "Standard 2022 Phantom X 9.5" + "Triple Black Limited Edition" | Triple Black limited edition trades at 2–3x standard model; separate tier is required |

**Assessment:** All four deviations are editorially justified by model complexity. The Note explaining the deviation is present in all four cases. These do not represent errors.

---

## Terminology

### "plumber's neck" (required) vs. "straight neck" (prohibited)
- No report uses "straight neck" as a standalone term.
- All 51 reports contain "plumber" when the model has a plumber's neck hosel.
- Models with flow neck, mid-slant, or mallet hosels describe their specific configuration correctly without using prohibited terminology.

**Result: PASS — 51/51 reports compliant.**

---

### "sole stamping" (required) vs. "sole stamp" (prohibited)
- All 51 reports use "sole stamping" consistently.
- No report uses the standalone "sole stamp" in the context of authenticity description.

**Result: PASS — 51/51 reports compliant.**

---

### "(Unconfirmed)" flag on disputed specs
All 51 reports apply the `(Unconfirmed)` flag appropriately on specifications that are uncertain. The flag is applied in Technical Specifications table cells, Basic Information table cells, and Distinctive Cosmetic Features text where applicable.

**Distribution of Unconfirmed flags:**
- High-confidence modern models (2020–2024): 1–3 flags, typically on original retail price or grip model
- Medium-confidence 2010s models: 1–6 flags
- Low-confidence older or rare models: 3–7 flags
- Genuinely data-limited models (`2023-my-girl`, `2022-monoblok-6`, `2022-monoblok-6-5`, `2009-circa-62-charcoal-mist-6`): 4–7 flags, appropriate given data quality

**Result: PASS — All 51 reports apply Unconfirmed flags correctly.**

---

## Pricing Methodology

### Source Citation
All 51 reports cite eBay sold/completed listings as the primary pricing source. Citation formats vary slightly but all include:
- Platform (eBay)
- Date window (typically Nov/Dec 2025 – Feb 2026)
- Number of data points considered

**Format variations observed (not errors):**
- Inline citation style: `(eBay sold listings, Nov 2025 – Feb 2026)`
- Italicized footer style: `*Source: 50+ eBay sold listings, Jan-Feb 2026. Accessed Feb 20, 2026.*`
- Report-level citation block: Date cited in body text adjacent to price figures

All formats communicate equivalent information. No report omits source or date.

**Result: PASS — 51/51 reports cite sources and dates.**

---

### Data Confidence Declaration
All 51 reports declare data confidence level in the Overview section. Confidence levels used:
- HIGH (68+ data points, tight spread)
- MEDIUM-HIGH (16–45 data points)
- MEDIUM (7–22 data points)
- MEDIUM-LOW (3–6 data points, model-identification uncertainty)
- LOW-MEDIUM (7–10 data points, dataset quality issues)
- LOW (0–5 data points, or zero standalone listings)

Models with LOW or LOW-MEDIUM confidence include prominent data warnings at the top of the Current Market Value section (blockquote format) in addition to the Overview statement.

**Result: PASS — 51/51 reports declare data confidence level.**

---

### Three-Tier Pricing Structure
All 51 reports present pricing in the Excellent / Good / Project condition framework (or a documented equivalent). Where real-world data does not support meaningful separation of condition tiers (e.g., Monoblok 6.5, My Girl, HXXIII Newport 1.5), the report explicitly states "No data available" rather than fabricating ranges.

**Result: PASS — No reports present fabricated condition-tier prices.**

---

## Data Contradictions Between Sections

All 51 reports were reviewed for internal consistency between the pricing tiers stated in Current Market Value, the benchmarks restated in Fair Price Benchmarks, and any pricing references in other sections. No contradictions were found.

**Specific checks:**
- Fair Price Benchmarks restates the same ranges as Current Market Value (not different numbers).
- Where sub-variants are priced separately in Current Market Value, the Fair Price Benchmarks section uses the same sub-variant structure.
- Comparable Models pricing references (where given) are consistent with or directionally consistent with the Current Market Value section.

**Result: PASS — No pricing contradictions identified across 51 reports.**

---

## Issues Log

### Minor Formatting Inconsistency: Em-dash character
Some reports (particularly `2014-select-newport-2`, `2024-phantom-9`, `2024-phantom-9-5`, and the majority of Batch 4–6 reports) use double-hyphen (`--`) as an em-dash in prose text, while earlier reports (Batch 1–2, including the gold standard) use the Unicode en-dash (`–`) in price ranges. The `--` occurrences are in table separator rows (`|---|---|`), prose em-dashes in running text, and price ranges in some batch 4–6 reports.

**Severity:** Low. Both are readable and parseable. Inconsistency does not affect content accuracy or user understanding. The difference is cosmetic and will not affect the rendered web experience materially.

**Recommendation:** Normalize to `–` (en-dash) for all price ranges during web content processing. The content-pipeline step (T14) should handle this as part of formatting standardization.

---

### Minor Structural Note: Data Warning Blockquotes
Five reports (`2007-futura-5w`, `2009-circa-62-charcoal-mist-6`, `2005-studio-style-newport-mid`, `2022-monoblok-6-5`, `2023-my-girl`) include a top-level DATA WARNING blockquote above the Overview section. This is not a structural violation — it is an appropriate editorial flag for genuinely low-confidence models. The blockquote format clearly communicates data limitations to readers.

**Severity:** None. Correct and appropriate.

---

### Minor Note: `2013-california-del-mar` H3 Structure
The California Del Mar report does not use the standard Excellent/Good/Project H3 labels in its pricing section. Instead it uses "Standard Right-Hand Model" and "Special Variant Pricing (Separate from Standard Model)" with embedded condition tiers. Given that the Del Mar has 56 sold listings and two well-documented sub-variants (1st of 500 numbered edition, Sea Mist colorway), this restructuring is appropriate. The embedded condition data is present and accurate.

**Severity:** None. Correct and appropriate.

---

## Summary

| Audit Category | Status | Notes |
|---|---|---|
| H2 section structure | PASS | 51/51 compliant |
| H3 subsection structure | PASS | 49/51 standard; 4 documented legitimate deviations |
| "plumber's neck" terminology | PASS | 51/51 compliant |
| "sole stamping" terminology | PASS | 51/51 compliant |
| "(Unconfirmed)" flag usage | PASS | All 51 applied correctly |
| Pricing source citations | PASS | 51/51 cite eBay with date windows |
| Data confidence declaration | PASS | 51/51 declare confidence level |
| Three-tier pricing structure | PASS | No fabricated data |
| Internal data contradictions | PASS | No contradictions found |
| Em-dash character consistency | MINOR | `--` vs `–` — cosmetic, normalize in processing |

**Overall assessment: All 51 reports are structurally consistent and editorially sound. No content-accuracy issues, no prohibited terminology, no missing required sections. One minor cosmetic formatting inconsistency (em-dash character) requires normalization during web processing.**
