# Putter Trader — Site Architecture

## URL Structure

```
putter-trader.com/
├── / (Homepage)
├── /putters/ (All Putters Index)
│   ├── /putters/1995-napa/
│   ├── /putters/2000-pro-platinum-laguna-2/
│   ├── /putters/2001-pro-platinum-laguna-mid-slant/
│   ├── /putters/2002-pro-platinum-laguna-2-5/
│   ├── /putters/2002-newport-mid-slant/
│   ├── /putters/2002-studio-design-2/
│   ├── /putters/2002-studio-stainless-newport-2/
│   ├── /putters/2004-futura/
│   ├── /putters/2005-studio-style-newport-2/
│   ├── /putters/2005-studio-style-newport-mid/
│   ├── /putters/2007-futura-5w/
│   ├── /putters/2008-detour-newport-2-5/
│   ├── /putters/2009-circa-62-charcoal-mist-3/
│   ├── /putters/2009-circa-62-charcoal-mist-6/
│   ├── /putters/2012-california-sonoma/
│   ├── /putters/2013-california-del-mar/
│   ├── /putters/2013-select-golo/
│   ├── /putters/2014-select-newport-2/
│   ├── /putters/2015-futura-x/
│   ├── /putters/2015-golo-5/
│   ├── /putters/2018-select-fastback/
│   ├── /putters/2018-select-squareback/
│   ├── /putters/2019-phantom-x-8-5/
│   ├── /putters/2019-select-fastback-2/
│   ├── /putters/2019-select-squareback-1-5/
│   ├── /putters/2020-special-select-newport/
│   ├── /putters/2020-special-select-newport-2/
│   ├── /putters/2020-special-select-newport-2-5/
│   ├── /putters/2021-champions-choice-flowback-5-5/
│   ├── /putters/2021-champions-choice-newport-2/
│   ├── /putters/2021-phantom-x-5/
│   ├── /putters/2021-phantom-x-5-5/
│   ├── /putters/2022-monoblok-6/
│   ├── /putters/2022-monoblok-6-5/
│   ├── /putters/2022-phantom-x-11-5/
│   ├── /putters/2022-phantom-x-5s/
│   ├── /putters/2022-phantom-x-7/
│   ├── /putters/2022-phantom-x-7-5/
│   ├── /putters/2022-phantom-x-9-5/
│   ├── /putters/2023-champions-choice-newport-1-5-plus/
│   ├── /putters/2023-hxxiii-newport-1-5/
│   ├── /putters/2023-my-girl/
│   ├── /putters/2023-super-select-newport/
│   ├── /putters/2023-super-select-squareback-2/
│   ├── /putters/2024-phantom-5-5/
│   ├── /putters/2024-phantom-7/
│   ├── /putters/2024-phantom-7-5/
│   ├── /putters/2024-phantom-9/
│   ├── /putters/2024-phantom-9-5/
│   ├── /putters/2024-phantom-11-5/
│   └── /putters/2024-phantom-11-long/
├── /collections/
│   ├── /collections/era/
│   │   ├── /collections/era/vintage-classics-1995-2002/
│   │   ├── /collections/era/studio-innovation-2004-2009/
│   │   ├── /collections/era/california-select-2012-2015/
│   │   ├── /collections/era/select-phantom-2018-2019/
│   │   └── /collections/era/modern-era-2020-2024/
│   ├── /collections/family/
│   │   ├── /collections/family/newport/
│   │   ├── /collections/family/newport-2/
│   │   ├── /collections/family/laguna/
│   │   ├── /collections/family/futura/
│   │   ├── /collections/family/phantom/
│   │   ├── /collections/family/select/
│   │   ├── /collections/family/special-select/
│   │   ├── /collections/family/super-select/
│   │   ├── /collections/family/champions-choice/
│   │   ├── /collections/family/golo/
│   │   ├── /collections/family/california/
│   │   ├── /collections/family/circa-62/
│   │   └── /collections/family/monoblok/
│   └── /collections/type/
│       ├── /collections/type/blade/
│       ├── /collections/type/mid-mallet/
│       └── /collections/type/mallet/
└── /about/
```

---

## Information Hierarchy

### Level 1: Homepage (/)
- Hero: what Putter Trader is and why it matters
- Featured/notable putters (curated selection, e.g., most searched, most collected)
- Quick navigation to: All Putters, Collections by Era, Collections by Family, Collections by Type
- Trust signals: methodology note, data sourcing, editorial independence disclaimer
- No affiliation with Scotty Cameron / Titleist disclosure

### Level 2: Index Pages

**All Putters (/putters/)**
- Full grid/list of all 51 putters
- Filterable by: era, family, type
- Sort options: year (newest first, oldest first), alphabetical
- Each putter card: name, year, type, family, thumbnail image (if available)

**Collections Index (/collections/)**
- Links to all three collection dimensions: era, family, type
- Brief explanation of collection dimensions

### Level 3: Collection Pages

**Era Pages (/collections/era/[era-slug]/)**
- Era overview: history, significance, key models
- Timeline visual
- All putters in era (card grid)
- Cross-era comparisons (links to neighboring eras)

**Family Pages (/collections/family/[family-slug]/)**
- Family history and evolution overview
- All putters in family (card grid, sorted by year)
- Key differences across generations
- Which models are most collectible / best value

**Type Pages (/collections/type/[type-slug]/)**
- Type overview: stroke type, fitting guidance, design philosophy
- All putters of this type (card grid)
- Value range summary for this type

### Level 4: Individual Putter Pages (/putters/[slug]/)
- Breadcrumb: Home > Putters > [Model Name]
- Full putter report content (market value, specs, authentication, collectibility)
- Sidebar/footer: related putters (same family, same era, same type)
- FAQ section (structured Q&A for schema)

### Utility Pages
- **/about/** — About Putter Trader, data methodology, disclaimer, editorial independence
- **/sitemap.xml** — Auto-generated sitemap
- **/robots.txt** — Crawl directives

---

## Navigation Hierarchy

### Primary Navigation (Header)
```
Putter Trader [logo/wordmark]
  |
  ├── Putters
  ├── Collections
  │     ├── By Era
  │     ├── By Family
  │     └── By Type
  └── About
```

### Breadcrumbs (All Pages)
- Homepage: no breadcrumb
- All Putters: Home
- Individual putter: Home > Putters > [Model Name]
- Era collection: Home > Collections > Era > [Era Name]
- Family collection: Home > Collections > Family > [Family Name]
- Type collection: Home > Collections > Type > [Type Name]
- About: Home > About

### Footer Navigation
```
Footer columns:
  Column 1: Browse Putters
    - All Putters
    - By Era
    - By Family
    - By Type
  Column 2: Eras
    - Vintage Classics (1995-2002)
    - Studio Innovation (2004-2009)
    - California & Select (2012-2015)
    - Select & Phantom (2018-2019)
    - Modern Era (2020-2024)
  Column 3: About
    - About Putter Trader
    - Methodology
    - Disclaimer
  Column 4: Legal
    - No affiliation with Scotty Cameron / Titleist / Acushnet
    - Copyright notice
```

---

## Internal Linking Strategy

### Putter Page → Related Putters
Each putter page includes a "Related Putters" section with links to:
1. **Same family** — all other putters in the same family (e.g., Newport 2 family)
2. **Same era** — 2-4 putters from the same era
3. **Same type** — 2-3 putters of the same type (blade/mid-mallet/mallet)

Prioritize links by relevance score: same family > same era > same type.

### Putter Page → Collection Pages
Each putter page includes breadcrumb links to:
- Era collection it belongs to
- Family collection it belongs to
- Type collection it belongs to

### Collection Pages → Putter Pages
Each collection page links to all member putter pages via cards.

### Collection Pages → Other Collection Pages
- Era pages: link to adjacent eras (previous/next)
- Family pages: link to related families (e.g., Newport links to Newport 2)
- Type pages: link to all three types in footer nav

### Homepage → Priority Pages
- Feature 6-8 flagship putters (Newport 2 family, Phantom family, vintage classics)
- Link to all 5 era collection pages
- Link to all 3 type collection pages

### Cross-Linking Rules
- Every putter page must link to at least 5 other pages
- Every collection page must link to all its member putter pages
- No orphan pages — every page must be reachable within 3 clicks from homepage

---

## Era → Putter Membership Map

### Vintage Classics (1995-2002)
- 1995-napa
- 2000-pro-platinum-laguna-2
- 2001-pro-platinum-laguna-mid-slant
- 2002-pro-platinum-laguna-2-5
- 2002-newport-mid-slant
- 2002-studio-design-2
- 2002-studio-stainless-newport-2

### Studio Innovation (2004-2009)
- 2004-futura
- 2005-studio-style-newport-2
- 2005-studio-style-newport-mid
- 2007-futura-5w
- 2008-detour-newport-2-5
- 2009-circa-62-charcoal-mist-3
- 2009-circa-62-charcoal-mist-6

### California & Select (2012-2015)
- 2012-california-sonoma
- 2013-california-del-mar
- 2013-select-golo
- 2014-select-newport-2
- 2015-futura-x
- 2015-golo-5

### Select & Phantom (2018-2019)
- 2018-select-fastback
- 2018-select-squareback
- 2019-phantom-x-8-5
- 2019-select-fastback-2
- 2019-select-squareback-1-5

### Modern Era (2020-2024)
- 2020-special-select-newport
- 2020-special-select-newport-2
- 2020-special-select-newport-2-5
- 2021-champions-choice-flowback-5-5
- 2021-champions-choice-newport-2
- 2021-phantom-x-5
- 2021-phantom-x-5-5
- 2022-monoblok-6
- 2022-monoblok-6-5
- 2022-phantom-x-11-5
- 2022-phantom-x-5s
- 2022-phantom-x-7
- 2022-phantom-x-7-5
- 2022-phantom-x-9-5
- 2023-champions-choice-newport-1-5-plus
- 2023-hxxiii-newport-1-5
- 2023-my-girl
- 2023-super-select-newport
- 2023-super-select-squareback-2
- 2024-phantom-5-5
- 2024-phantom-7
- 2024-phantom-7-5
- 2024-phantom-9
- 2024-phantom-9-5
- 2024-phantom-11-5
- 2024-phantom-11-long

---

## Family → Putter Membership Map

### Newport
- 2002-newport-mid-slant
- 2020-special-select-newport
- 2023-super-select-newport

### Newport 2
- 2000-pro-platinum-laguna-2 (Laguna 2 is Newport 2 shape)
- 2002-pro-platinum-laguna-2-5
- 2002-studio-stainless-newport-2
- 2005-studio-style-newport-2
- 2014-select-newport-2
- 2020-special-select-newport-2
- 2020-special-select-newport-2-5
- 2021-champions-choice-newport-2
- 2023-champions-choice-newport-1-5-plus
- 2023-hxxiii-newport-1-5

### Laguna
- 2000-pro-platinum-laguna-2
- 2001-pro-platinum-laguna-mid-slant
- 2002-pro-platinum-laguna-2-5

### Futura
- 2004-futura
- 2007-futura-5w
- 2015-futura-x

### Phantom / Phantom X
- 2019-phantom-x-8-5
- 2021-phantom-x-5
- 2021-phantom-x-5-5
- 2022-phantom-x-11-5
- 2022-phantom-x-5s
- 2022-phantom-x-7
- 2022-phantom-x-7-5
- 2022-phantom-x-9-5
- 2024-phantom-5-5
- 2024-phantom-7
- 2024-phantom-7-5
- 2024-phantom-9
- 2024-phantom-9-5
- 2024-phantom-11-5
- 2024-phantom-11-long

### Select
- 2013-select-golo (Select era)
- 2014-select-newport-2
- 2018-select-fastback
- 2018-select-squareback
- 2019-select-fastback-2
- 2019-select-squareback-1-5

### Special Select
- 2020-special-select-newport
- 2020-special-select-newport-2
- 2020-special-select-newport-2-5

### Super Select
- 2023-super-select-newport
- 2023-super-select-squareback-2

### Champions Choice
- 2021-champions-choice-flowback-5-5
- 2021-champions-choice-newport-2
- 2023-champions-choice-newport-1-5-plus

### Golo
- 2013-select-golo
- 2015-golo-5

### California
- 2012-california-sonoma
- 2013-california-del-mar

### Circa 62
- 2009-circa-62-charcoal-mist-3
- 2009-circa-62-charcoal-mist-6

### Monoblok
- 2022-monoblok-6
- 2022-monoblok-6-5

### Studio / Studio Style (era grouping — no dedicated family page)
- 2002-studio-design-2
- 2002-studio-stainless-newport-2
- 2005-studio-style-newport-2
- 2005-studio-style-newport-mid
- 2008-detour-newport-2-5

### Other / Standalone
- 1995-napa (vintage, pre-family era)
- 2023-my-girl (limited edition, standalone)
- 2023-hxxiii-newport-1-5 (limited/annual release)

---

## Type → Putter Membership Map

### Blade
- 1995-napa
- 2000-pro-platinum-laguna-2
- 2001-pro-platinum-laguna-mid-slant
- 2002-pro-platinum-laguna-2-5
- 2002-newport-mid-slant
- 2002-studio-design-2
- 2002-studio-stainless-newport-2
- 2005-studio-style-newport-2
- 2005-studio-style-newport-mid
- 2008-detour-newport-2-5
- 2014-select-newport-2
- 2018-select-fastback
- 2019-select-fastback-2
- 2020-special-select-newport
- 2020-special-select-newport-2
- 2020-special-select-newport-2-5
- 2021-champions-choice-newport-2
- 2021-phantom-x-5
- 2022-phantom-x-5s
- 2023-champions-choice-newport-1-5-plus
- 2023-hxxiii-newport-1-5
- 2023-my-girl
- 2023-super-select-newport
- 2024-phantom-5-5

### Mid-Mallet
- 2013-select-golo
- 2015-golo-5
- 2018-select-squareback
- 2019-select-squareback-1-5
- 2021-champions-choice-flowback-5-5
- 2021-phantom-x-5-5
- 2022-monoblok-6
- 2022-monoblok-6-5
- 2022-phantom-x-7
- 2022-phantom-x-7-5
- 2023-super-select-squareback-2
- 2024-phantom-7
- 2024-phantom-7-5

### Mallet
- 2004-futura
- 2007-futura-5w
- 2009-circa-62-charcoal-mist-3
- 2009-circa-62-charcoal-mist-6
- 2012-california-sonoma
- 2013-california-del-mar
- 2015-futura-x
- 2019-phantom-x-8-5
- 2022-phantom-x-9-5
- 2022-phantom-x-11-5
- 2024-phantom-9
- 2024-phantom-9-5
- 2024-phantom-11-5
- 2024-phantom-11-long

---

## Canonical URL Rules

- All URLs are lowercase, hyphenated
- No trailing slash variation (canonical = with trailing slash; redirect without)
- No query string parameters on canonical pages
- Canonical tag on every page pointing to itself
- No duplicate content between collection pages and putter pages (collections use excerpts/cards, not full content)

---

## Sitemap Priority Assignments

| Page Type | Priority | Change Freq |
|---|---|---|
| Homepage | 1.0 | monthly |
| Individual putter pages (51) | 0.9 | monthly |
| Era collection pages (5) | 0.8 | monthly |
| Family collection pages (13) | 0.7 | monthly |
| Type collection pages (3) | 0.7 | monthly |
| All Putters index | 0.8 | monthly |
| About page | 0.3 | yearly |

---

## robots.txt Directives

```
User-agent: *
Allow: /
Disallow: /admin/
Disallow: /draft/

Sitemap: https://putter-trader.com/sitemap.xml
```
