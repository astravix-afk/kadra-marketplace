export type TemplateTier = "free" | "pro";
export type TemplateStatus = "live-demo" | "preview-only" | "coming-soon";
export type ArtworkVariant =
  | "swiss-saas"
  | "mono-index"
  | "ceramic-objects"
  | "optics-tech"
  | "cassette-sound"
  | "brutalist-agency"
  | "neural-prism"
  | "kinetic-drift"
  | "glass-strata"
  | "east-pavilion"
  | "object-store"
  | "hyperion-zero";

export interface TemplateItem {
  id: string;
  slug: string;
  indexNumber: string;
  name: string;
  subtitle: string;
  category: string; // matches CATEGORIES slug
  tier: TemplateTier;
  price: number; // USD, 0 for free
  status: TemplateStatus;
  featured?: boolean;
  publishedAt: string; // ISO date for newest sorting
  version: string;
  description: string;
  artDirection: string;
  palette: [string, string, string];
  image?: string;
  galleryImages?: string[];
  artworkVariant?: ArtworkVariant;
  externalDemoUrl?: string; // optional override for future external templates
  features: string[];
  motionHighlights: string[];
  techStack: string[];
  pagesIncluded: string[];
  license: {
    personal: string;
    commercial: string;
    attribution: string;
  };
  metrics: {
    fpsTarget: string;
    lighthouseEstimate: string;
    bundleProfile: string;
  };
}

export const TEMPLATES: TemplateItem[] = [
  // =========================================================
  // 6 FULL LIVE INTERACTIVE DEMONSTRATIONS (3 FREE + 3 PRO)
  // =========================================================
  {
    id: "tpl-01",
    slug: "kuro-arch",
    indexNumber: "01",
    name: "Kuroda Atelier",
    subtitle: "Concrete minimalism for spatial & architectural practices.",
    category: "architecture",
    tier: "free",
    price: 0,
    status: "live-demo",
    featured: true,
    publishedAt: "2026-12-20",
    version: "2.1.0",
    description:
      "Inspired by poured-concrete courtyards and razor-slit daylight, Kuroda Atelier frames architectural monographs with calm precision. Visitors can switch seamlessly between elevation views, floor-plan annotations, and commissioned residential dossiers.",
    artDirection: "Kyoto poured concrete, bone plaster, hairline structural drafting lines, zero clutter.",
    palette: ["#eceae5", "#1c1c1a", "#7f7c75"],
    image: "/images/demo-kuro-arch.jpg",
    galleryImages: ["/images/demo-kuro-arch.jpg"],
    features: [
      "Interactive spatial blueprint & floor-plan mode switcher",
      "Scroll-synchronized elevation plate reveals",
      "Expandable commission dossier drawer with material specs",
      "Responsive Swiss drafting grid across desktop, tablet, mobile",
      "Zero-dependency inquiry modal with form validation",
      "Full reduced-motion graceful fallback",
    ],
    motionHighlights: [
      "Clip-path architectural aperture reveals",
      "Drafting hairline draw-in choreography",
      "Smooth blueprint-to-photography crossfade",
    ],
    techStack: ["Next.js 16", "TypeScript", "CSS Modules", "Framer Motion"],
    pagesIncluded: ["Studio Opening", "Selected Works", "Floor-Plan Explorer", "Materials Ledger", "Commission Drawer"],
    license: {
      personal: "Free unlimited personal & portfolio sites.",
      commercial: "Free for client & studio projects.",
      attribution: "Optional (credit appreciated).",
    },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "98 / 100", bundleProfile: "Lightweight (< 115 kB)" },
  },
  {
    id: "tpl-02",
    slug: "sable-photo",
    indexNumber: "02",
    name: "Sable & Light",
    subtitle: "Analog medium-format monograph & darkroom contact sheet.",
    category: "photography",
    tier: "free",
    price: 0,
    status: "live-demo",
    featured: true,
    publishedAt: "2026-12-16",
    version: "1.8.2",
    description:
      "Crafted for documentary photographers, fine-art printmakers, and visual essayists. Sable & Light pairs a museum print gallery with an interactive contact-sheet view, live film-stock tonal presets (Tri-X, Ilford HP5, Warm Platinum), and camera EXIF inspection.",
    artDirection: "Silver gelatin monochrome, generous archival mat borders, quiet darkroom focus.",
    palette: ["#f6f5f2", "#0f0f0f", "#7a7976"],
    image: "/images/demo-sable-photo.jpg",
    galleryImages: ["/images/demo-sable-photo.jpg"],
    features: [
      "Toggle between Exhibition Print View & Contact Sheet Index",
      "Interactive film-stock tonal grading simulator",
      "Full-screen darkroom lightbox with keyboard arrow navigation",
      "Per-plate EXIF aperture, shutter, and stock ledger",
      "Print edition availability & collector inquiry flow",
      "Fluid mobile touch gallery gestures",
    ],
    motionHighlights: [
      "Shutter-speed cross-dissolve between exhibition plates",
      "Contact sheet magnification spring transitions",
      "Darkroom vignette fade choreography",
    ],
    techStack: ["Next.js 16", "TypeScript", "Vanilla CSS", "Framer Motion"],
    pagesIncluded: ["Monograph Cover", "Series Index", "Contact Sheet", "Darkroom Lightbox", "Print Editions"],
    license: {
      personal: "Free unlimited personal photography portfolios.",
      commercial: "Free for commercial studio commissions.",
      attribution: "Optional.",
    },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "99 / 100", bundleProfile: "Ultra-light (< 95 kB)" },
  },
  {
    id: "tpl-03",
    slug: "verge-notes",
    indexNumber: "03",
    name: "Julian Mercer",
    subtitle: "Swiss editorial personal site, case studies & essay archive.",
    category: "personal-brands",
    tier: "free",
    price: 0,
    status: "live-demo",
    featured: true,
    publishedAt: "2026-12-12",
    version: "1.5.0",
    description:
      "A razor-sharp digital home for founders, design directors, and independent writers. Balances monumental typographic clarity with tactile case-study accordions, an essay reader drawer, live reading-time calculation, and one-click contact clipboard feedback.",
    artDirection: "Warm linen stone, matte obsidian ink, crisp brass editorial accents, calm Swiss spacing.",
    palette: ["#f2eee8", "#181715", "#b08d55"],
    image: "/images/demo-verge-notes.jpg",
    galleryImages: ["/images/demo-verge-notes.jpg"],
    features: [
      "Interactive expandable case-study dossiers with outcomes",
      "Built-in essay & field-note reader overlay",
      "One-click email copy with tactile confirmation state",
      "Live scroll-progress reading indicator",
      "Filterable speaking, advisory & writing timeline",
      "Keyboard-accessible accordion and dialog focus traps",
    ],
    motionHighlights: [
      "Editorial line-by-line typography wipe",
      "Tactile hairline accordion expansion",
      "Scroll-linked reading progress rail",
    ],
    techStack: ["Next.js 16", "TypeScript", "CSS Modules", "Framer Motion"],
    pagesIncluded: ["Editorial Intro", "Selected Impact", "Essays & Notes", "Career Ledger", "Direct Contact"],
    license: {
      personal: "Free unlimited personal websites.",
      commercial: "Free for consulting & agency personal sites.",
      attribution: "Optional.",
    },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "99 / 100", bundleProfile: "Ultra-light (< 90 kB)" },
  },
  {
    id: "tpl-04",
    slug: "aether-pulse",
    indexNumber: "04",
    name: "AETHER ONE",
    subtitle: "Flagship spatial audio headphone launch with live 3D sculpture.",
    category: "product-launches",
    tier: "pro",
    price: 149,
    status: "live-demo",
    featured: true,
    publishedAt: "2026-12-26",
    version: "3.0.0",
    description:
      "An exhibition-grade product launch crafted to rival heritage acoustic houses. Features a live interactive Three.js CNC-ring acoustic sculpture, scroll-controlled disassembly storytelling, real-time frequency response visualizer canvas, anodized finish configurator, and a reserve bag drawer.",
    artDirection: "Pitch-black obsidian void, bead-blasted titanium, champagne-bronze rim lighting, zero neon.",
    palette: ["#090908", "#f1ede4", "#c5a572"],
    image: "/images/demo-aether-pulse.jpg",
    galleryImages: ["/images/demo-aether-pulse.jpg", "/images/demo-aether-detail.jpg"],
    features: [
      "Interactive Three.js WebGL 3D acoustic ring & headband sculpture",
      "Scroll-linked driver reveal & exploded engineering narrative",
      "Live finish selector (Obsidian Titanium / Raw Silver / Burnished Bronze)",
      "Real-time Canvas 2D spatial soundwave & ANC mode visualizer",
      "Precision technical specification matrix",
      "Interactive reservation drawer with quantity & engraving note",
    ],
    motionHighlights: [
      "Pointer-reactive 3D camera orbit & rim lighting",
      "Macro exploded driver crossfade & layer parallax",
      "Real-time acoustic harmonic sine wave synthesizer",
    ],
    techStack: ["Next.js 16", "TypeScript", "Three.js", "Canvas 2D", "Framer Motion"],
    pagesIncluded: ["3D Launch Stage", "Acoustic Engineering", "Finish Studio", "Sound Modes", "Reservation Bag"],
    license: {
      personal: "Included for single personal flagship.",
      commercial: "Single brand or client commercial deployment.",
      attribution: "Not required.",
    },
    metrics: { fpsTarget: "60 fps (WebGL)", lighthouseEstimate: "95 / 100", bundleProfile: "Code-split Three.js" },
  },
  {
    id: "tpl-05",
    slug: "maison-solene",
    indexNumber: "05",
    name: "Maison Solène",
    subtitle: "Parisian haute couture digital lookbook & atelier boutique.",
    category: "fashion",
    tier: "pro",
    price: 189,
    status: "live-demo",
    featured: true,
    publishedAt: "2026-12-24",
    version: "2.6.0",
    description:
      "Designed like walking into a quiet Rue Saint-Honoré salon after closing. Maison Solène alternates warm ivory editorial curtains with chiaroscuro runway photography, interactive fabric dossier drawers, size selection, lookbook shopping bag state, and kinetic serif chapters.",
    artDirection: "Ivory raw silk, deep espresso charcoal plaster, Caravaggio lighting, dramatic serif poise.",
    palette: ["#181412", "#f4efe6", "#b89f82"],
    image: "/images/demo-maison-solene.jpg",
    galleryImages: ["/images/demo-maison-solene.jpg", "/images/demo-maison-look2.jpg", "/images/demo-maison-look3.jpg"],
    features: [
      "Multi-chapter seasonal couture runway lookbook",
      "Interactive piece inspection drawer with fabric provenance & sizing",
      "Working client-side Atelier Bag with quantity & subtotal",
      "Chiaroscuro editorial image curtain transitions",
      "Kinetic serif collection marquee & chapter switcher",
      "Private salon appointment booking modal",
    ],
    motionHighlights: [
      "Silk-curtain vertical clip-path transitions",
      "Perspective hover parallax across portrait plates",
      "Fluid slide-over atelier drawer choreography",
    ],
    techStack: ["Next.js 16", "TypeScript", "CSS Modules", "Framer Motion"],
    pagesIncluded: ["Campaign Curtain", "Runway Chapters", "Atelier Index", "Garment Drawer", "Private Salon"],
    license: {
      personal: "Included for single site.",
      commercial: "Full commercial fashion house or client launch.",
      attribution: "Not required.",
    },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "97 / 100", bundleProfile: "Optimized (< 130 kB)" },
  },
  {
    id: "tpl-06",
    slug: "vortex-gt",
    indexNumber: "06",
    name: "Valken GT-R",
    subtitle: "Nordic electric hypercar configurator & telemetry experience.",
    category: "automotive",
    tier: "pro",
    price: 219,
    status: "live-demo",
    featured: true,
    publishedAt: "2026-12-22",
    version: "3.2.0",
    description:
      "A moody wet-basalt studio launch engineered for electric hypercars and flagship mobility brands. Includes interactive exterior finish, wheel geometry, and active aero configurators updating range/downforce telemetry live, plus an animated aerodynamic wind-tunnel canvas.",
    artDirection: "Wet basalt obsidian, alabaster overhead linear tube lighting, disciplined amber signature.",
    palette: ["#0a0a0a", "#f2eee6", "#d4793c"],
    image: "/images/demo-vortex-gt.jpg",
    galleryImages: ["/images/demo-vortex-gt.jpg"],
    features: [
      "Live exterior studio tint, forged wheel & aero track-pack configurator",
      "Real-time telemetry HUD recalculating 0–100 km/h, downforce & range",
      "Interactive aerodynamic wind-tunnel Canvas 2D streamline simulation",
      "Drive-mode switcher (Tour / Track / Endurance)",
      "Build-sheet reservation summary & deposit preview drawer",
      "High-contrast accessible dark instrument typography",
    ],
    motionHighlights: [
      "Real-time airflow vector streamlines reacting to aero mode",
      "Rolling tabular numeric telemetry counter transitions",
      "Studio key-light color shift matching chosen finish",
    ],
    techStack: ["Next.js 16", "TypeScript", "Canvas 2D", "Framer Motion"],
    pagesIncluded: ["Studio Reveal", "Live Configurator", "Wind Tunnel Lab", "Chassis Specs", "Build Allocation"],
    license: {
      personal: "Included for single concept showcase.",
      commercial: "Full commercial automotive brand or agency license.",
      attribution: "Not required.",
    },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "96 / 100", bundleProfile: "Optimized (< 135 kB)" },
  },

  // =========================================================
  // REMAINING 7 FREE CATALOG LISTINGS (PREVIEW ONLY)
  // =========================================================
  {
    id: "tpl-07",
    slug: "brera-table",
    indexNumber: "07",
    name: "Osteria Brera",
    subtitle: "Milanese twilight dining room, tasting menus & cellar ledger.",
    category: "restaurants",
    tier: "free",
    price: 0,
    status: "preview-only",
    publishedAt: "2026-12-09",
    version: "1.2.0",
    description:
      "Warm walnut, ivory linen, and terrazzo calm tailored for independent bistros, natural wine bars, and contemporary dining rooms seeking quiet hospitality online.",
    artDirection: "Milanese twilight warmth, brass lamp amber, serif menu typography.",
    palette: ["#f0e8dd", "#2b211a", "#a77c4e"],
    image: "/images/tpl-brera.jpg",
    features: ["Seasonal menu switcher", "Table reservation drawer UI", "Wine cellar pairing ledger", "Mobile-first hours & map bar"],
    motionHighlights: ["Gentle candlelit parallax", "Accordion menu reveals"],
    techStack: ["Next.js 16", "TypeScript", "Vanilla CSS"],
    pagesIncluded: ["Dining Room", "Menus", "Cellar", "Reservations"],
    license: { personal: "Free", commercial: "Free", attribution: "Optional" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "98 / 100", bundleProfile: "Lightweight" },
  },
  {
    id: "tpl-08",
    slug: "field-saas",
    indexNumber: "08",
    name: "Cadence OS",
    subtitle: "Swiss calm SaaS flagship stripped of neon dashboards.",
    category: "saas",
    tier: "free",
    price: 0,
    status: "preview-only",
    publishedAt: "2026-12-05",
    version: "1.4.0",
    description:
      "Designed for developer tools and calm software teams who refuse purple gradients. Features interactive product rhythm previews, transparent pricing matrix, and crisp editorial release notes.",
    artDirection: "Alabaster paper, slate ink, crisp hairline rules, precision monospace specs.",
    palette: ["#f3f3f0", "#14181a", "#4a6572"],
    artworkVariant: "swiss-saas",
    features: ["Interactive tier pricing toggle", "Changelog archive layout", "Product walkthrough tabs", "Documentation entry grid"],
    motionHighlights: ["Crisp spring tab indicator", "Scroll-linked workflow diagram"],
    techStack: ["Next.js 16", "TypeScript", "Framer Motion"],
    pagesIncluded: ["Overview", "Workflows", "Pricing", "Changelog"],
    license: { personal: "Free", commercial: "Free", attribution: "Optional" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "99 / 100", bundleProfile: "Ultra-light" },
  },
  {
    id: "tpl-09",
    slug: "mono-desk",
    indexNumber: "09",
    name: "Lumen Index",
    subtitle: "Archival directory portfolio for multidisciplinary designers.",
    category: "portfolios",
    tier: "free",
    price: 0,
    status: "preview-only",
    publishedAt: "2026-11-29",
    version: "1.1.0",
    description:
      "An index-first portfolio combining a crisp typographic project table with instant hover preview plates and a minimal biography ledger.",
    artDirection: "Neutral gallery bone, sharp grotesque table grid, zero visual noise.",
    palette: ["#eeece7", "#111110", "#847f75"],
    artworkVariant: "mono-index",
    features: ["Sortable index table", "Instant hover plate previews", "Case study template", "Client archive ledger"],
    motionHighlights: ["Pointer-tracking thumbnail reveal", "Smooth row expansion"],
    techStack: ["Next.js 16", "TypeScript", "CSS Modules"],
    pagesIncluded: ["Index", "Project Detail", "Profile", "Contact"],
    license: { personal: "Free", commercial: "Free", attribution: "Optional" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "99 / 100", bundleProfile: "Ultra-light" },
  },
  {
    id: "tpl-10",
    slug: "atelier-shop",
    indexNumber: "10",
    name: "Kanso Objects",
    subtitle: "Quiet ceramic & homeware storefront built for tactile craft.",
    category: "e-commerce",
    tier: "free",
    price: 0,
    status: "preview-only",
    publishedAt: "2026-11-22",
    version: "1.3.1",
    description:
      "An uncluttered digital storefront celebrating material texture, maker provenance, and serene checkout ergonomics for small-batch homeware studios.",
    artDirection: "Limestone cream, stoneware charcoal, cedar accents, generous plate whitespace.",
    palette: ["#f2eee8", "#201e1b", "#8d7b68"],
    artworkVariant: "ceramic-objects",
    features: ["Collection grid & material filter", "Product detail drawer", "Client cart preview state", "Maker journal"],
    motionHighlights: ["Gentle scale-in product plates", "Drawer slide physics"],
    techStack: ["Next.js 16", "TypeScript", "Framer Motion"],
    pagesIncluded: ["Shop", "Product Detail", "Journal", "Cart"],
    license: { personal: "Free", commercial: "Free", attribution: "Optional" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "98 / 100", bundleProfile: "Lightweight" },
  },
  {
    id: "tpl-11",
    slug: "pulse-dev",
    indexNumber: "11",
    name: "Vectra Labs",
    subtitle: "Precision optical & robotics engineering showcase.",
    category: "technology",
    tier: "free",
    price: 0,
    status: "preview-only",
    publishedAt: "2026-11-18",
    version: "1.0.5",
    description:
      "Editorial clarity for hardware labs, photonics teams, and industrial research groups communicating dense specifications effortlessly.",
    artDirection: "Graphite steel, warm off-white schematics, technical monospace indexing.",
    palette: ["#151617", "#eceae4", "#c84323"],
    artworkVariant: "optics-tech",
    features: ["Spec sheet table generator", "Research paper index", "Hardware diagram callouts", "Team directory"],
    motionHighlights: ["Vector schematic draw-in", "Staggered telemetry bars"],
    techStack: ["Next.js 16", "TypeScript", "SVG Motion"],
    pagesIncluded: ["Lab Overview", "Systems", "Publications", "Careers"],
    license: { personal: "Free", commercial: "Free", attribution: "Optional" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "98 / 100", bundleProfile: "Lightweight" },
  },
  {
    id: "tpl-12",
    slug: "sound-tape",
    indexNumber: "12",
    name: "Cassette 09",
    subtitle: "Independent record label, catalog sleeves & listening deck.",
    category: "music-and-entertainment",
    tier: "free",
    price: 0,
    status: "preview-only",
    publishedAt: "2026-11-14",
    version: "1.2.4",
    description:
      "Built for ambient labels, mastering houses, and touring composers. Showcases square sleeve releases, tracklists, and tour dates in warm studio darkness.",
    artDirection: "Tape-deck matte black, warm vu-meter ochre, condensed display type.",
    palette: ["#121110", "#ede9e0", "#c8863c"],
    artworkVariant: "cassette-sound",
    features: ["Release catalog grid", "Tracklist preview UI", "Tour date ledger", "Artist profile cards"],
    motionHighlights: ["Spinning reel subtle rotation", "Audio bar pulse animation"],
    techStack: ["Next.js 16", "TypeScript", "Vanilla CSS"],
    pagesIncluded: ["Releases", "Artists", "Tour", "Store"],
    license: { personal: "Free", commercial: "Free", attribution: "Optional" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "98 / 100", bundleProfile: "Lightweight" },
  },
  {
    id: "tpl-13",
    slug: "raw-studio",
    indexNumber: "13",
    name: "Gridwerk",
    subtitle: "Swiss brutalist starter site for agile design studios.",
    category: "creative-agencies",
    tier: "free",
    price: 0,
    status: "preview-only",
    publishedAt: "2026-11-08",
    version: "1.6.0",
    description:
      "Unapologetically crisp structural typography, bold vermilion punctuation, and zero decorative fluff for studios that let client work speak loudly.",
    artDirection: "High-contrast newsprint alabaster, carbon black rules, vermilion spot ink.",
    palette: ["#f4f2ee", "#0d0d0c", "#c84323"],
    artworkVariant: "brutalist-agency",
    features: ["Manifesto opening block", "Service matrix", "Selected case studies", "Direct brief submission UI"],
    motionHighlights: ["Hard-cut editorial wipes", "Interactive rule hover states"],
    techStack: ["Next.js 16", "TypeScript", "CSS Modules"],
    pagesIncluded: ["Home", "Work", "Services", "Studio"],
    license: { personal: "Free", commercial: "Free", attribution: "Optional" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "99 / 100", bundleProfile: "Ultra-light" },
  },

  // =========================================================
  // REMAINING 11 PRO CATALOG LISTINGS (PREVIEW ONLY / COMING SOON)
  // =========================================================
  {
    id: "tpl-14",
    slug: "horology-01",
    indexNumber: "14",
    name: "Vaucheron IX",
    subtitle: "Haute horlogerie caliber exhibition & private allocation vault.",
    category: "luxury-brands",
    tier: "pro",
    price: 249,
    status: "preview-only",
    featured: true,
    publishedAt: "2026-12-19",
    version: "2.0.0",
    description:
      "Macro mechanical storytelling engineered for independent watchmakers. Scroll reveals bridge ruby bearings, balance wheels, and bespoke strap pairings in whisper-quiet gallery light.",
    artDirection: "Gunmetal slate, ruthenium bridges, warm champagne gold macro highlights.",
    palette: ["#0f1011", "#f0ece4", "#c5a572"],
    image: "/images/tpl-horology.jpg",
    features: ["Scroll-linked caliber layer breakdown", "Interactive complication glossary", "Private collector concierge drawer", "Case material & strap switcher"],
    motionHighlights: ["Escapement tick easing rhythm", "Macro depth-of-field parallax"],
    techStack: ["Next.js 16", "TypeScript", "GSAP ScrollTrigger", "Three.js"],
    pagesIncluded: ["Maison", "Caliber IX", "Archive", "Concierge"],
    license: { personal: "Single site", commercial: "Single brand deployment", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "95 / 100", bundleProfile: "Code-split" },
  },
  {
    id: "tpl-15",
    slug: "veloce-agency",
    indexNumber: "15",
    name: "Bureau Noir",
    subtitle: "Avant-garde brutalist agency flagship with spatial case studies.",
    category: "creative-agencies",
    tier: "pro",
    price: 169,
    status: "preview-only",
    featured: true,
    publishedAt: "2026-12-15",
    version: "2.4.0",
    description:
      "Monolithic travertine loft energy translated into an interactive digital flagship. Built for design direction houses pitching global cultural and luxury campaigns.",
    artDirection: "Raw dark plaster, sunlit travertine monoliths, architectural serif contrast.",
    palette: ["#151412", "#ede8df", "#b5a48e"],
    image: "/images/tpl-agency-noir.jpg",
    features: ["Full-bleed campaign showreel frame", "Horizontal exhibition case gallery", "Interactive studio capabilities ledger", "Multi-office world clock"],
    motionHighlights: ["Velocity-sensitive scroll ribbon", "Cursor-magnetic media plates"],
    techStack: ["Next.js 16", "TypeScript", "GSAP", "Framer Motion"],
    pagesIncluded: ["Showreel", "Selected Work", "Disciplines", "Manifesto", "Inquire"],
    license: { personal: "Single site", commercial: "Single agency commercial site", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "96 / 100", bundleProfile: "Optimized" },
  },
  {
    id: "tpl-16",
    slug: "maison-scent",
    indexNumber: "16",
    name: "Nocturne Parfums",
    subtitle: "Botanical fragrance maison with caustic sunlight storytelling.",
    category: "luxury-brands",
    tier: "pro",
    price: 195,
    status: "preview-only",
    featured: true,
    publishedAt: "2026-12-14",
    version: "2.1.0",
    description:
      "Built for niche perfumers and apothecaries. Translates scent pyramids, raw botanical extraction notes, and amber glass flacons into slow sensory digital rituals.",
    artDirection: "Raw travertine, smoked amber glass caustics, bone plaster walls.",
    palette: ["#ebe3d5", "#241e18", "#9c6d32"],
    image: "/images/tpl-parfum.jpg",
    features: ["Interactive scent pyramid explorer", "Discovery set bundle builder", "Editorial ingredient monograph", "Minimalist bag drawer"],
    motionHighlights: ["Golden caustic light drift", "Soft editorial veil reveals"],
    techStack: ["Next.js 16", "TypeScript", "CSS Shaders", "Framer Motion"],
    pagesIncluded: ["Collection", "Scent Notes", "Botanicals", "Boutiques"],
    license: { personal: "Single site", commercial: "Commercial brand flagship", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "97 / 100", bundleProfile: "Optimized" },
  },
  {
    id: "tpl-17",
    slug: "omakase-kyo",
    indexNumber: "17",
    name: "Kyo Room",
    subtitle: "Eight-seat Kyoto omakase counter with seasonal seating ritual.",
    category: "restaurants",
    tier: "pro",
    price: 129,
    status: "preview-only",
    publishedAt: "2026-12-10",
    version: "1.9.0",
    description:
      "Wabi-sabi precision for Michelin-caliber dining rooms. Hinoki wood tones, charred cedar darkness, and chaptered course poetry ending in a calm seating release calendar.",
    artDirection: "Pale hinoki cypress, charred cedar charcoal, spotlighted raku ceramic.",
    palette: ["#161412", "#e9e0d3", "#a88b6b"],
    image: "/images/tpl-omakase.jpg",
    features: ["Chaptered tasting course narrative", "Interactive seat release calendar", "Ceramics & sake provenance guide", "Private dining request flow"],
    motionHighlights: ["Lantern spotlight cursor glow", "Unhurried vertical chapter fades"],
    techStack: ["Next.js 16", "TypeScript", "GSAP", "Framer Motion"],
    pagesIncluded: ["Arrival", "Courses", "Craft & Vessels", "Seating"],
    license: { personal: "Single site", commercial: "Commercial restaurant license", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "97 / 100", bundleProfile: "Lightweight" },
  },
  {
    id: "tpl-18",
    slug: "vinyl-press",
    indexNumber: "18",
    name: "Subsonic Archive",
    subtitle: "Audiophile turntable & limited pressing archive experience.",
    category: "music-and-entertainment",
    tier: "pro",
    price: 149,
    status: "preview-only",
    publishedAt: "2026-12-08",
    version: "2.0.1",
    description:
      "Celebrates tactile vinyl engineering and sonic culture. Pairs low-key hardware photography with animated groove grooves, crate filtering, and pressing run telemetry.",
    artDirection: "Brushed aluminum, dark walnut plinth, slate shadows, crisp mono specs.",
    palette: ["#101010", "#eae6df", "#8b6343"],
    image: "/images/tpl-vinyl.jpg",
    features: ["Interactive groove playback preview UI", "Limited edition pressing counter", "Hardware spec comparator", "Crate archive filters"],
    motionHighlights: ["Inertia platter rotation physics", "Tonearm drop reveal animation"],
    techStack: ["Next.js 16", "TypeScript", "Canvas 2D", "Framer Motion"],
    pagesIncluded: ["Turntables", "Pressings", "Acoustic Lab", "Journal"],
    license: { personal: "Single site", commercial: "Commercial brand license", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "96 / 100", bundleProfile: "Optimized" },
  },
  {
    id: "tpl-19",
    slug: "synth-neural",
    indexNumber: "19",
    name: "Helios AI",
    subtitle: "Sculptural optical-computing launch for serious AI labs.",
    category: "technology",
    tier: "pro",
    price: 179,
    status: "preview-only",
    publishedAt: "2026-12-04",
    version: "2.2.0",
    description:
      "Rejects glowing blue brain clichés in favor of calm optical-glass minimalism, interactive benchmark explorers, and restrained amber light physics.",
    artDirection: "Anodized matte black fins, warm amber optical refraction, Swiss precision.",
    palette: ["#0d0d0d", "#edeae3", "#d4893f"],
    artworkVariant: "neural-prism",
    features: ["Interactive latency benchmark charts", "Optical architecture scroll guide", "API docs quick-preview switcher", "Enterprise brief modal"],
    motionHighlights: ["Light-beam refraction shader strip", "Fluid data scrub transitions"],
    techStack: ["Next.js 16", "TypeScript", "Three.js", "Framer Motion"],
    pagesIncluded: ["Platform", "Research", "Benchmarks", "Enterprise"],
    license: { personal: "Single site", commercial: "Commercial tech flagship", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "95 / 100", bundleProfile: "Code-split" },
  },
  {
    id: "tpl-20",
    slug: "drift-lab",
    indexNumber: "20",
    name: "Subzero 404",
    subtitle: "Kinetic typography & WebGL distortion studio laboratory.",
    category: "experimental-websites",
    tier: "pro",
    price: 199,
    status: "preview-only",
    publishedAt: "2026-12-01",
    version: "1.7.0",
    description:
      "An unapologetically experimental playground uniting responsive liquid displacement planes, variable-axis kinetic posters, and spatial index navigation.",
    artDirection: "Deep museum obsidian, liquid silver typography, crisp vermilion coordinates.",
    palette: ["#080808", "#e5e3de", "#c84323"],
    artworkVariant: "kinetic-drift",
    features: ["Displacement distortion image plane", "Variable kinetic type wall", "Spatial drag-canvas archive", "Performance adaptive WebGL tier"],
    motionHighlights: ["Custom GLSL ripple shader", "Elastic cursor velocity trails"],
    techStack: ["Next.js 16", "TypeScript", "Three.js", "GLSL"],
    pagesIncluded: ["Canvas Index", "Experiments", "Lab Notes", "Contact"],
    license: { personal: "Single site", commercial: "Single studio flagship", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps (adaptive)", lighthouseEstimate: "92 / 100", bundleProfile: "Lazy WebGL" },
  },
  {
    id: "tpl-21",
    slug: "forma-saas",
    indexNumber: "21",
    name: "Strata Cloud",
    subtitle: "Frosted-glass architectural SaaS experience for design systems.",
    category: "saas",
    tier: "pro",
    price: 139,
    status: "preview-only",
    publishedAt: "2026-11-26",
    version: "1.8.0",
    description:
      "Turns complex infrastructure products into calm cascading smoked-glass layers. Built for flagship enterprise software launches that value taste over noise.",
    artDirection: "Cascading translucent stone glass, warm alabaster daylight, graphite typography.",
    palette: ["#e7e5df", "#171819", "#64727a"],
    artworkVariant: "glass-strata",
    features: ["Layered architecture scroll diagram", "Enterprise SLA comparison", "Interactive security matrix", "Customer dossier deck"],
    motionHighlights: ["3D perspective layer fan-out", "Precision scroll snapping rail"],
    techStack: ["Next.js 16", "TypeScript", "GSAP ScrollTrigger", "Framer Motion"],
    pagesIncluded: ["Product", "Architecture", "Security", "Pricing"],
    license: { personal: "Single site", commercial: "Commercial SaaS marketing site", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "97 / 100", bundleProfile: "Optimized" },
  },
  {
    id: "tpl-22",
    slug: "atelier-kengo",
    indexNumber: "22",
    name: "Pavilion East",
    subtitle: "Cultural institution & museum exhibition ticketing showcase.",
    category: "architecture",
    tier: "pro",
    price: 169,
    status: "preview-only",
    publishedAt: "2026-11-20",
    version: "1.5.0",
    description:
      "Tailored for galleries, biennial pavilions, and cultural foundations balancing monumental exhibition photography with effortless timed-entry navigation.",
    artDirection: "Monumental limestone scale, generous vertical margins, museum placard indexing.",
    palette: ["#efeae1", "#141312", "#6e685f"],
    artworkVariant: "east-pavilion",
    features: ["Exhibition calendar filter", "Curatorial essay reader", "Floor guide interactive map", "Timed ticketing preview UI"],
    motionHighlights: ["Gallery room crossfade", "Architectural margin parallax"],
    techStack: ["Next.js 16", "TypeScript", "Framer Motion"],
    pagesIncluded: ["Current Shows", "Archive", "Visit", "Journal"],
    license: { personal: "Single site", commercial: "Institutional & client license", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "98 / 100", bundleProfile: "Optimized" },
  },
  {
    id: "tpl-23",
    slug: "kinetik-store",
    indexNumber: "23",
    name: "Object 04",
    subtitle: "Sculptural industrial-goods flagship e-commerce system.",
    category: "e-commerce",
    tier: "pro",
    price: 159,
    status: "preview-only",
    publishedAt: "2026-11-12",
    version: "2.3.0",
    description:
      "Transforms object retail into a digital exhibition. Features oversized typographic product reveals, color-material swatches, quick-add drawers, and lookbook pairings.",
    artDirection: "Chalk stone void, matte anodized aluminum accents, crisp Swiss cart UI.",
    palette: ["#f0ede7", "#111111", "#c5a572"],
    artworkVariant: "object-store",
    features: ["Full collection filter & sort", "Variant material swatches", "Persistent bag drawer", "Editorial drop story blocks"],
    motionHighlights: ["Shared-element thumbnail-to-detail", "Magnetic quick-add indicator"],
    techStack: ["Next.js 16", "TypeScript", "Framer Motion"],
    pagesIncluded: ["Flagship", "Catalog", "Object Detail", "Drops", "Bag"],
    license: { personal: "Single site", commercial: "Single brand storefront", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps", lighthouseEstimate: "96 / 100", bundleProfile: "Optimized" },
  },
  {
    id: "tpl-24",
    slug: "zero-gravity",
    indexNumber: "24",
    name: "Hyperion Drift",
    subtitle: "Spatial WebGL installation & orbital scroll monograph.",
    category: "experimental-websites",
    tier: "pro",
    price: 229,
    status: "coming-soon",
    publishedAt: "2026-12-27",
    version: "0.9.0-rc",
    description:
      "Currently completing final mobile shader profiling in the foundry. Hyperion Drift pairs orbital Three.js camera splines with refractive mirror sculptures and sound-optional spatial cues.",
    artDirection: "Liquid chrome monoliths above mirror-black water, whisper-quiet warm horizon.",
    palette: ["#060606", "#e8e4dc", "#c5a572"],
    artworkVariant: "hyperion-zero",
    features: ["Orbital Three.js spline camera", "Custom Fresnel mirror shader", "Adaptive mobile quality tier", "Curatorial audio toggle"],
    motionHighlights: ["Continuous spline camera flight", "Real-time specular reflection sweep"],
    techStack: ["Next.js 16", "TypeScript", "Three.js", "Custom GLSL"],
    pagesIncluded: ["Orbital Stage", "Plates", "Exhibition Notes"],
    license: { personal: "Coming Soon", commercial: "Reserve launch notification", attribution: "Not required" },
    metrics: { fpsTarget: "60 fps (desktop)", lighthouseEstimate: "In Profiling", bundleProfile: "Upcoming" },
  },
];

export const FREE_TEMPLATES = TEMPLATES.filter((t) => t.tier === "free");
export const PRO_TEMPLATES = TEMPLATES.filter((t) => t.tier === "pro");
export const LIVE_DEMO_TEMPLATES = TEMPLATES.filter((t) => t.status === "live-demo");
export const FEATURED_TEMPLATES = TEMPLATES.filter((t) => t.featured);

export function getTemplateBySlug(slug: string): TemplateItem | undefined {
  return TEMPLATES.find((t) => t.slug === slug);
}

export function getRelatedTemplates(template: TemplateItem, limit = 3): TemplateItem[] {
  const sameCategory = TEMPLATES.filter(
    (t) => t.slug !== template.slug && t.category === template.category
  );
  const sameTierLive = TEMPLATES.filter(
    (t) =>
      t.slug !== template.slug &&
      t.category !== template.category &&
      t.tier === template.tier &&
      t.status === "live-demo"
  );
  const fallback = TEMPLATES.filter(
    (t) =>
      t.slug !== template.slug &&
      !sameCategory.includes(t) &&
      !sameTierLive.includes(t)
  );
  return [...sameCategory, ...sameTierLive, ...fallback].slice(0, limit);
}
