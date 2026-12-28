# Template Management & Rebranding Guide

## 1. Rebranding the Marketplace

All brand-level copy and metadata live in a single file:

- `src/config/brand.ts`: Change `name`, `wordmark`, `descriptor`, `tagline`, `edition`, `domain`, `contactEmail`, `legalEntity`, and `city`.
- `src/styles/tokens.css`: Update `:root` color tokens (`--surface-alabaster`, `--surface-vault`, `--accent-vermilion`, `--accent-brass`) to establish a new visual system without editing component files.

## 2. Adding a New Template Listing

Append a `TemplateItem` object to `TEMPLATES` in `src/data/templates.ts`:

```ts
{
  id: "tpl-25",
  slug: "solstice-hotel",
  indexNumber: "25",
  name: "Solstice Retreat",
  subtitle: "Alpine hospitality sanctuary with seasonal light transitions.",
  category: "luxury-brands", // must match a slug in src/data/categories.ts
  tier: "pro",
  price: 179,
  status: "preview-only", // "live-demo" | "preview-only" | "coming-soon"
  publishedAt: "2026-12-28",
  version: "1.0.0",
  description: "...",
  artDirection: "...",
  palette: ["#f2eee6", "#1a1816", "#a88458"],
  image: "/images/solstice-hotel.jpg", // or set artworkVariant for procedural poster art
  externalDemoUrl: "https://your-external-demo.example.com", // optional
  features: ["Seasonal gallery switch", "Suite booking drawer"],
  motionHighlights: ["Parallax snow ridge reveals"],
  techStack: ["Next.js 16", "TypeScript", "Framer Motion"],
  pagesIncluded: ["Home", "Suites", "Dining", "Reserve"],
  license: { personal: "Single site", commercial: "Single hotel deployment", attribution: "Not required" },
  metrics: { fpsTarget: "60 fps", lighthouseEstimate: "97 / 100", bundleProfile: "Optimized" },
}
```

It will automatically appear in:
- `/marketplace` (searchable, filterable, sortable)
- `/pro` (if `tier: "pro"`)
- `/templates/solstice-hotel`
- `/preview/solstice-hotel`
- `sitemap.xml`

## 3. Adding a Full Internal Live Demonstration

1. Create `src/demos/<slug>/<Name>Demo.tsx` marked `"use client"`.
2. Register the dynamic import in `src/demos/DemoRegistry.tsx`.
3. Set `status: "live-demo"` on the matching entry in `src/data/templates.ts`.

Alternatively, set `externalDemoUrl` on any template to load an externally hosted demo inside `/preview/[slug]`.

## 4. Using Curator Studio (`/admin`)

The `/admin` console lets you test new draft listings instantaneously inside browser `localStorage` without modifying source code, and lists live environment readiness for all production integrations.
