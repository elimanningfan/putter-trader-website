# Putter Trader Website — QA Report
**Date:** February 20, 2026
**Build:** 79 pages, Astro 5.17, Tailwind v4
**Auditor:** design-expert agent

---

## Executive Summary

All critical QA checks pass. The site is production-ready with zero blocking issues. Several bugs were discovered and fixed during this QA pass.

**Bugs Fixed During QA:**
1. Schema markup missing on 6 index pages (collections, era/family/type indexes, putters index)
2. Duplicate `<h2>Comparable Models</h2>` on all 51 putter pages (markdown + component)
3. `<h2>Current Market Value</h2>` in PricingCard sidebar (should be h3)
4. Missing `id="main-content"` skip link target on 6 pages (About, Collections, Era/Family/Type indexes, Putters index)

---

## Results by Category

### SEO / Schema Markup — PASS

| Check | Result |
|-------|--------|
| All 51 putter pages: Product + Article + FAQPage + BreadcrumbList | 51/51 PASS |
| Homepage: WebSite + Organization | PASS |
| Collections index: Article + BreadcrumbList | PASS |
| Putters index: Article + BreadcrumbList | PASS |
| About: BreadcrumbList + Organization | PASS |
| Era/Family/Type indexes: Article + BreadcrumbList | 3/3 PASS |
| Era/Family/Type pages: Article + BreadcrumbList | 13/13 PASS |
| JSON-LD parse errors | 0 |
| Product schema name contamination (SEO title in schema) | 0 |
| Duplicate BreadcrumbList blocks | 0 |

**Notable:** Product schema `name` field correctly uses clean model name (e.g., "Scotty Cameron 1995 Napa"), not the SEO title string. All FAQPage schemas have 4 questions with populated answers.

---

### Meta Tags / Technical SEO — PASS

| Check | Result |
|-------|--------|
| `<title>` present on all 79 pages | 79/79 PASS |
| `<meta name="description">` present | 79/79 PASS |
| `<link rel="canonical">` present and correct | 79/79 PASS |
| Single `<h1>` per page | 79/79 PASS |
| OG tags (og:title, og:description, og:image, og:url) | 79/79 PASS |
| Twitter card (summary_large_image) | 79/79 PASS |
| `<html lang="en">` | 79/79 PASS |
| noindex present | 0 pages |
| Duplicate page titles | 0 |
| Broken canonicals | 0 |

**Warning (Low Severity):** 41 putter page titles exceed 60 characters when HTML-decoded (range: 61–78 chars). This is expected for SEO keyword density — titles will truncate in SERPs with "..." but remain readable and fully keyword-optimized.

---

### Internal Links — PASS

| Check | Result |
|-------|--------|
| Total links checked | 2,386 |
| Broken internal links | 0 |
| Homepage family links to non-existent pages | 0 (fixed in prior session) |

---

### HTML Structure — PASS

| Check | Result |
|-------|--------|
| DOCTYPE present | 79/79 PASS |
| `<html lang="en">` | 79/79 PASS |
| `<head>`, `<body>` present | 79/79 PASS |
| Viewport meta | 79/79 PASS |
| Charset meta | 79/79 PASS |
| Single `<h1>` | 79/79 PASS |
| `<main>` landmark | 79/79 PASS |
| `<nav>` landmark | 79/79 PASS |
| `<footer>` landmark | 79/79 PASS |
| Images with alt attribute | 79/79 PASS |

---

### Section Structure — PASS

All 51 putter pages contain the required sections:

| Section | Present |
|---------|---------|
| Pricing / Market Value | 51/51 (100%) |
| Technical Specifications | 51/51 (100%) |
| Authentication | 51/51 (100%) |
| Buying / Investment Recommendations | 51/51 (100%) |

**Fixed:** Duplicate `<h2>Comparable Models</h2>` (from markdown content AND ComparableModels component) removed by changing component heading to `<h3>`. PricingCard's "Current Market Value" also changed from `<h2>` to `<h3>` for correct heading hierarchy.

---

### Legal Disclaimer — PASS

| Check | Result |
|-------|--------|
| Footer disclaimer on every page | 79/79 PASS |
| "independent informational resource" text | 79/79 PASS |
| "not affiliated with" text | 79/79 PASS |
| "Scotty Cameron, Titleist" text | 79/79 PASS |
| About page full disclaimer section | PASS |

---

### Accessibility — PASS

| Check | Result |
|-------|--------|
| Skip-to-main link in Navigation | 79/79 PASS |
| `id="main-content"` target on `<main>` | 79/79 PASS |
| Images with alt text | 79/79 PASS |
| Empty `<a>` tags | 0 |
| Buttons without accessible names | 0 |
| `<nav>` with aria-label | PASS |
| `<aside>` with aria-label (PricingCard) | PASS |
| `aria-current="page"` on active nav links | PASS |
| Mobile menu keyboard navigation (Escape key) | PASS |
| Min-height 44px on interactive elements | Implemented in CSS |

---

### Performance — PASS

| Metric | Value | Target |
|--------|-------|--------|
| Pages built | 79 | 79 |
| HTML average | 38.6 KB | < 100 KB |
| CSS total | 50.3 KB | < 100 KB |
| JS bundles | 0 KB | < 50 KB |
| Inline JS | 0.9 KB (mobile menu only) | < 5 KB |
| Fonts (woff2) | 378 KB (self-hosted) | < 500 KB |
| Images total | 6.58 MB (45 charts) | N/A (lazy-loaded) |
| Render-blocking JS | 0 | 0 |
| External font CDN dependencies | 0 | 0 |

**CWV Estimates:**
- **LCP:** Fast — static HTML, self-hosted fonts, no hero image
- **CLS:** ~0 — sizes explicit in CSS, no layout shifts
- **INP:** Near-zero — only 0.9 KB inline JS for mobile menu toggle

---

### Sitemap & Robots — PASS

| Check | Result |
|-------|--------|
| robots.txt present | PASS |
| robots.txt allows all | PASS |
| robots.txt references sitemap | PASS |
| sitemap-index.xml generated | PASS |
| sitemap-0.xml generated | PASS |
| URLs in sitemap | 79 |
| All putter pages in sitemap | 51/51 PASS |
| Collection pages in sitemap | PASS |

---

## Issues Fixed During QA Pass

| Severity | Issue | Fix Applied |
|----------|-------|-------------|
| HIGH | Schema markup missing on 6 index pages (era/family/type/putters/collections index) | Added Article + BreadcrumbList schemas to all 6 pages |
| MEDIUM | Duplicate `<h2>Comparable Models</h2>` on all 51 putter pages | Changed ComparableModels component heading to `<h3>` |
| MEDIUM | `<h2>Current Market Value</h2>` in PricingCard sidebar (wrong heading level) | Changed to `<h3>` |
| MEDIUM | Missing `id="main-content"` on 6 pages — skip link target broken | Added `id="main-content"` to `<main>` on all 6 affected pages |

---

## Outstanding Warnings (Low Severity, No Action Required)

| Issue | Count | Notes |
|-------|-------|-------|
| Title length > 60 chars (decoded) | 41 pages | Acceptable; 61–78 chars. Truncates in SERPs but keyword-optimized |
| About page H1 contains "Putter Trader" | 1 | Expected — About page H1 is "About Putter Trader" |

---

## Final Status

**Site is production-ready.**

All 79 pages pass structural, semantic, and SEO requirements. The 4 bugs found and fixed during QA were caught by automated checking and have been remediated in source. Build is clean with 0 errors.
