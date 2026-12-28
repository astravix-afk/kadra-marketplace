# KADRA — Animated Website Template Marketplace

An independently conceived, exhibition-grade animated website template marketplace built with **Next.js 16 (App Router)**, **React 19**, **TypeScript**, **Vanilla CSS design tokens**, **GSAP ScrollTrigger**, **Framer Motion**, and **Three.js / GLSL shaders**.

> **Brand Concept:** *Architectural Daylight & Obsidian Cinema* — warm alabaster plaster daylight galleries transitioning smoothly into a deep obsidian Pro Exhibition Vault accented with burnished vermilion (`#c84323`) and champagne brass (`#c5a572`).

---

## Quick Start

```bash
# Install dependencies
npm install

# Run local development server
npm run dev

# Type-check and compile production bundle
npx tsc --noEmit
npm run build
npm start
```

Open `http://localhost:3000` (runs completely locally with zero external credentials required).

---

## Key Features & Routes

| Route | Purpose |
| :--- | :--- |
| `/` | Exhibition homepage: WebGL caustic hero + giant wordmark + floating spatial plates, asymmetric featured spread, Free collection hall, dark Obsidian Pro Vault spotlight, scroll-driven filmstrip (`GSAP ScrollTrigger`), 15-category discovery index, interactive Motion Lab with Reduced Motion toggle, foundry benefits, FAQ accordion, and finale CTA. |
| `/marketplace` | Curated archive of **24 distinct templates** (10 Free, 14 Pro) across **all 15 categories** with live search, tier filter, Live Demos Only toggle, sorting (Featured, Newest, Price Low/High), animated layout transitions, loading shimmer, and empty state. |
| `/pro` | Dedicated dark-cinema **Pro Exhibition Vault** highlighting live playable Pro sandboxes, entitlement architecture notice, and the full 14-edition Pro catalog. |
| `/templates/[slug]` | Dynamic dossier page: hero preview, gallery plates, pricing, Free/Pro classification, features, motion highlights, tech stack, performance profile, license summary, responsive preview indicators, Live Demo CTA, Save toggle, and entitlement gate check. |
| `/preview/[slug]` | Responsive live-preview wrapper embedding `/demo/[slug]` in a real `<iframe>` with **Desktop (`1440`) / Tablet (`768`) / Mobile (`390`)** switching, reload, open-in-new-tab, and return-to-marketplace controls. |
| `/demo/[slug]` | Standalone full-screen interactive demonstration website (6 complete live apps). |
| `/auth` | Sign In, Registration, and Google OAuth integration UI (*Local Preview Mode* — clearly discloses no real authentication occurs without credentials). |
| `/checkout` | Free instant local claim & simulated Pro test order flow (*no real cards charged or stored*). |
| `/dashboard` | Personal Library backed by `localStorage`: saved shortlist, claimed/simulated-purchased templates, order history, and server-side entitlement verification check. |
| `/admin` | Curator Studio: add/remove local draft template entries (live in `/marketplace`), configure optional external demo URLs, and inspect external integration readiness. |
| `/api/health` | Runtime readiness & catalog summary JSON endpoint. |
| `/api/downloads/[slug]` | **Server-side entitlement gate**: returns structured manifest metadata for Free editions (`HTTP 200`), and explicitly rejects unverified requests for paid Pro bundles (`HTTP 401`). No paid static ZIP files exist in `/public`. |

---

## Six Complete Live Demonstration Websites

**Free Editions (3)**
1. **`kuro-arch` — Kuroda Atelier** (*Architecture*): Concrete minimalism, interactive Elevation Photo ↔ Blueprint Grid switcher, project dossier selector, commission drawer.
2. **`sable-photo` — Sable & Light** (*Photography*): Silver gelatin monograph, Exhibition Print ↔ Contact Sheet grid toggle, live film-stock grading simulator (`Ilford HP5`, `Tri-X`, `Warm Platinum`, `Selenium`), keyboard-navigable Darkroom Lightbox.
3. **`verge-notes` — Julian Mercer** (*Personal brands*): Swiss editorial portfolio, live reading progress rail, expandable case-study accordion, essay reader drawer, one-click email clipboard copy.

**Pro Editions (3)**
4. **`aether-pulse` — AETHER ONE** (*Product launches* — `$149`): Live interactive **Three.js CNC acoustic driver sculpture** reacting to pointer orbit and finish selection, Assembled ↔ Exploded driver view, Canvas 2D spatial frequency/ANC visualizer, reservation bag drawer with engraving note.
5. **`maison-solene` — Maison Solène** (*Fashion* — `$189`): Parisian couture lookbook triptych, chiaroscuro garment dossier drawer with silk provenance & EU sizing, Atelier Bag state, Private Salon fitting modal.
6. **`vortex-gt` — Valken GT-R** (*Automotive* — `$219`): Nordic electric hypercar studio configurator (paint finish, drive/aero mode, carbon track pack) updating telemetry HUD live (`0–100 km/h`, downforce, range, mass), animated **Canvas 2D CFD wind-tunnel streamline simulation**, build allocation modal.

---

## Project Structure

```text
kadra-marketplace/
├── public/images/                # 15 bespoke generated museum-grade photographs
├── docs/
│   ├── TEMPLATE_MANAGEMENT.md    # How to rebrand & add future templates/demos
│   └── ASSETS_ATTRIBUTION.md     # Media, font, icon, and shader attributions
├── src/
│   ├── config/
│   │   ├── brand.ts              # Configurable brand identity & copy
│   │   └── integrations.ts       # External integration readiness flags
│   ├── data/
│   │   ├── categories.ts         # All 15 required categories
│   │   ├── templates.ts          # Centralized 24-template registry
│   │   └── faqs.ts               # Licensing, security, and motion FAQs
│   ├── lib/
│   │   ├── motion.ts             # Shared easing curves, springs, reduced-motion helper
│   │   ├── store.tsx             # localStorage client workspace provider
│   │   └── entitlements.ts       # Server-side paid-download verification contract
│   ├── styles/
│   │   ├── tokens.css            # Centralized design tokens
│   │   └── globals.css           # Pure Vanilla CSS foundation + archival grain
│   ├── components/
│   │   ├── layout/               # BrandMark, adaptive Navbar, monumental Footer
│   │   ├── motion/               # MaskedReveal, MagneticButton, HeroCanvas (WebGL), MotionLab
│   │   ├── marketplace/          # TemplateArtwork, TemplateCard, MarketplaceExplorer, PreviewFrame
│   │   └── home/                 # HomeExhibition orchestration
│   ├── demos/                    # 6 standalone live demo sites + DemoRegistry
│   └── app/                      # Next.js App Router pages & API endpoints
├── .env.example
└── next.config.ts
```

---

## External Integrations Required for Production

This application operates fully locally without credentials. To enable live commerce:

1. **Authentication & Google OAuth** (`AUTH_SECRET`, `GOOGLE_CLIENT_ID`, `GOOGLE_CLIENT_SECRET`): Connect Auth.js / NextAuth, Clerk, or Supabase Auth in `src/app/auth/page.tsx`.
2. **Payments** (`NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`, `STRIPE_SECRET_KEY`, `STRIPE_WEBHOOK_SECRET`): Replace the simulated order recorder in `src/app/checkout/page.tsx` with Stripe Checkout Sessions + webhook handler.
3. **Database** (`DATABASE_URL`): Persist catalog items, user profiles, saved bookmarks, and verified order entitlements in PostgreSQL (Prisma/Drizzle/Supabase).
4. **Protected Downloads** (`STORAGE_BUCKET_URL`, `STORAGE_ACCESS_KEY_ID`, `STORAGE_SECRET_ACCESS_KEY`, `DOWNLOAD_SIGNING_SECRET`): Update `evaluateDownloadAccess()` in `src/lib/entitlements.ts` to query verified orders and mint short-lived presigned URLs from private object storage.
5. **Email Receipts** (`RESEND_API_KEY`, `EMAIL_FROM`): Trigger confirmation emails from your payment webhook.

---

## Deployment Notes

Deploy cleanly to **Vercel**, **Node/Docker host**, or **Cloud Run**:

- Set the production environment variables listed in `.env.example`.
- Run `npm run build && npm start` (standard Next.js 16 production server).
- Never copy paid `.zip` source archives into `public/`.

See [docs/TEMPLATE_MANAGEMENT.md](docs/TEMPLATE_MANAGEMENT.md) and [docs/ASSETS_ATTRIBUTION.md](docs/ASSETS_ATTRIBUTION.md) for extension and attribution details.
