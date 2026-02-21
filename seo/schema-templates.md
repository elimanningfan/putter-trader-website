# Putter Trader — JSON-LD Schema Templates

All schema is injected into `<script type="application/ld+json">` in the `<head>` of each page.
Multiple schema blocks can appear on the same page (e.g., Product + BreadcrumbList + FAQPage).

---

## 1. Product Schema — Individual Putter Pages

Used on all 51 `/putters/[slug]/` pages.

```json
{
  "@context": "https://schema.org",
  "@type": "Product",
  "name": "[Full Model Name] Putter",
  "description": "[One-sentence description of the putter. E.g.: The Scotty Cameron 2014 Select Newport 2 is a 303 stainless steel blade putter and one of the most widely-used blade designs on professional tours worldwide.]",
  "brand": {
    "@type": "Brand",
    "name": "Scotty Cameron"
  },
  "manufacturer": {
    "@type": "Organization",
    "name": "Titleist / Acushnet Company"
  },
  "category": "Golf Putters",
  "material": "[Material, e.g.: 303 stainless steel]",
  "offers": {
    "@type": "AggregateOffer",
    "priceCurrency": "USD",
    "lowPrice": "[Lowest secondary market price — Project condition low end]",
    "highPrice": "[Highest secondary market price — Excellent condition high end]",
    "offerCount": "[Number of data points if available, else omit]",
    "availability": "https://schema.org/InStoreOnly",
    "seller": {
      "@type": "Organization",
      "name": "Secondary Market (eBay, 2nd Swing, etc.)"
    }
  },
  "aggregateRating": {
    "@type": "AggregateRating",
    "ratingValue": "[Collectibility score 1-5 if we implement, else omit this block]",
    "reviewCount": "[Number of data points]"
  },
  "image": "https://putter-trader.com/images/putters/[slug].jpg",
  "url": "https://putter-trader.com/putters/[slug]/"
}
```

**Notes:**
- `lowPrice` = lowest value in the Project Condition range
- `highPrice` = highest value in the Excellent Condition range
- Omit `aggregateRating` if no rating system is implemented
- `image` only if we have a putter image; omit if not

---

## 2. Article Schema — Individual Putter Pages

Complements the Product schema. Marks the page as editorial content.

```json
{
  "@context": "https://schema.org",
  "@type": "Article",
  "headline": "Scotty Cameron [Model Name]: Value, Specs & Authentication Guide",
  "description": "[Meta description text for this page]",
  "author": {
    "@type": "Organization",
    "name": "Putter Trader",
    "url": "https://putter-trader.com"
  },
  "publisher": {
    "@type": "Organization",
    "name": "Putter Trader",
    "url": "https://putter-trader.com",
    "logo": {
      "@type": "ImageObject",
      "url": "https://putter-trader.com/images/logo.png"
    }
  },
  "datePublished": "[ISO date of first publication, e.g.: 2026-02-01]",
  "dateModified": "[ISO date of last update, e.g.: 2026-02-20]",
  "mainEntityOfPage": {
    "@type": "WebPage",
    "@id": "https://putter-trader.com/putters/[slug]/"
  },
  "about": {
    "@type": "Product",
    "name": "Scotty Cameron [Model Name] Putter",
    "brand": {
      "@type": "Brand",
      "name": "Scotty Cameron"
    }
  }
}
```

---

## 3. FAQPage Schema — Authentication Sections

Used on all putter pages that have an Authentication section (all 51 pages).
Place as a third schema block, after Product and Article.

```json
{
  "@context": "https://schema.org",
  "@type": "FAQPage",
  "mainEntity": [
    {
      "@type": "Question",
      "name": "How do I authenticate a Scotty Cameron [Model Name]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[2-3 sentence summary of key authentication indicators. E.g.: Look for crisp, uniformly-spaced sole stampings with correct font, factory-applied paint fill in the correct colors, and machined sole weight ports with properly engraved weights. The hosel should have no visible weld seams or rough edges. Counterfeit versions often show blurry stampings, incorrect paint fill colors, or misaligned engravings.]"
      }
    },
    {
      "@type": "Question",
      "name": "How much is a Scotty Cameron [Model Name] worth?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[2-3 sentence value summary. E.g.: A Scotty Cameron 2014 Select Newport 2 in Good condition typically sells for $189-$270 on the secondary market. Excellent condition examples range from $250-$316. Key value drivers include face condition, headcover inclusion, original length, and whether original grip is intact.]"
      }
    },
    {
      "@type": "Question",
      "name": "What are the specs of the Scotty Cameron [Model Name]?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[2-3 sentence specs summary. E.g.: The Scotty Cameron 2014 Select Newport 2 is a 303 stainless steel blade putter with a plumber's neck hosel and moderate toe hang. It features two interchangeable sole weights at heel and toe positions and a precision milled face. Standard lengths run 33 to 35 inches.]"
      }
    },
    {
      "@type": "Question",
      "name": "Is the Scotty Cameron [Model Name] a good putter?",
      "acceptedAnswer": {
        "@type": "Answer",
        "text": "[2-3 sentence summary of who the putter suits. E.g.: The 2014 Select Newport 2 suits golfers with an arcing putting stroke who prefer a traditional blade shape. The heel-and-toe weighting offers forgiveness while retaining the feedback of a blade. It is a strong choice for players who prefer the Newport 2 geometry and want a mid-decade Select with good secondary market availability.]"
      }
    }
  ]
}
```

**Notes:**
- Minimum 3 FAQ questions per page; 4 shown above is recommended
- Questions must match content actually on the page (Google verifies)
- Use natural question phrasing that matches actual search queries
- Additional questions can be added for model-specific topics (e.g., "What is the difference between the Scotty Cameron Phantom X 7 and the Phantom 7?")

---

## 4. BreadcrumbList Schema — All Pages

### Homepage (/)
No breadcrumb schema needed.

### All Putters Index (/putters/)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://putter-trader.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Putters",
      "item": "https://putter-trader.com/putters/"
    }
  ]
}
```

### Individual Putter Page (/putters/[slug]/)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://putter-trader.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Putters",
      "item": "https://putter-trader.com/putters/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "[Full Model Display Name]",
      "item": "https://putter-trader.com/putters/[slug]/"
    }
  ]
}
```

### Era Collection Page (/collections/era/[era-slug]/)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://putter-trader.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Collections",
      "item": "https://putter-trader.com/collections/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "By Era",
      "item": "https://putter-trader.com/collections/era/"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "[Era Display Name]",
      "item": "https://putter-trader.com/collections/era/[era-slug]/"
    }
  ]
}
```

### Family Collection Page (/collections/family/[family-slug]/)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://putter-trader.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Collections",
      "item": "https://putter-trader.com/collections/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "By Family",
      "item": "https://putter-trader.com/collections/family/"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "[Family Display Name]",
      "item": "https://putter-trader.com/collections/family/[family-slug]/"
    }
  ]
}
```

### Type Collection Page (/collections/type/[type-slug]/)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://putter-trader.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "Collections",
      "item": "https://putter-trader.com/collections/"
    },
    {
      "@type": "ListItem",
      "position": 3,
      "name": "By Type",
      "item": "https://putter-trader.com/collections/type/"
    },
    {
      "@type": "ListItem",
      "position": 4,
      "name": "[Type Display Name]",
      "item": "https://putter-trader.com/collections/type/[type-slug]/"
    }
  ]
}
```

### About Page (/about/)
```json
{
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  "itemListElement": [
    {
      "@type": "ListItem",
      "position": 1,
      "name": "Home",
      "item": "https://putter-trader.com/"
    },
    {
      "@type": "ListItem",
      "position": 2,
      "name": "About",
      "item": "https://putter-trader.com/about/"
    }
  ]
}
```

---

## 5. WebSite Schema — Homepage Only

```json
{
  "@context": "https://schema.org",
  "@type": "WebSite",
  "name": "Putter Trader",
  "url": "https://putter-trader.com",
  "description": "Independent value, specs, and authentication guide for 51 Scotty Cameron putter models (1995-2024). Not affiliated with Scotty Cameron, Titleist, or Acushnet.",
  "potentialAction": {
    "@type": "SearchAction",
    "target": {
      "@type": "EntryPoint",
      "urlTemplate": "https://putter-trader.com/putters/?q={search_term_string}"
    },
    "query-input": "required name=search_term_string"
  }
}
```

---

## 6. Organization Schema — Homepage + About Page

```json
{
  "@context": "https://schema.org",
  "@type": "Organization",
  "name": "Putter Trader",
  "url": "https://putter-trader.com",
  "description": "Independent informational resource covering Scotty Cameron putter values, specifications, and authentication. Not affiliated with Scotty Cameron, Titleist, or Acushnet.",
  "logo": {
    "@type": "ImageObject",
    "url": "https://putter-trader.com/images/logo.png"
  },
  "sameAs": []
}
```

---

## Implementation Notes

### Per-Page Schema Checklist

| Page Type | Product | Article | FAQPage | BreadcrumbList | WebSite | Organization |
|---|---|---|---|---|---|---|
| Homepage | — | — | — | — | Yes | Yes |
| All Putters Index | — | — | — | Yes | — | — |
| Individual Putter | Yes | Yes | Yes | Yes | — | — |
| Era Collection | — | Yes | — | Yes | — | — |
| Family Collection | — | Yes | — | Yes | — | — |
| Type Collection | — | Yes | — | Yes | — | — |
| About | — | — | — | Yes | — | Yes |

### Price Range Updates
When market data is updated, update `lowPrice` and `highPrice` in the Product schema.
The `dateModified` in Article schema must also be updated whenever content changes.

### Disclaimer Note in Schema
The `description` field in Organization schema must always include "Not affiliated with Scotty Cameron, Titleist, or Acushnet." to be legally accurate and transparent.
