export interface TemplateCategory {
  slug: string;
  label: string;
  shortLabel: string;
  description: string;
  accentTone: string;
  previewImage?: string;
}

export const CATEGORIES: TemplateCategory[] = [
  {
    slug: "luxury-brands",
    label: "Luxury brands",
    shortLabel: "Luxury",
    description: "Haute horlogerie, niche perfumery, and heritage maisons framed with unhurried pacing.",
    accentTone: "#c5a572",
    previewImage: "/images/tpl-horology.jpg",
  },
  {
    slug: "fashion",
    label: "Fashion",
    shortLabel: "Fashion",
    description: "Digital lookbooks, runway narratives, and editorial silhouettes built for couture houses.",
    accentTone: "#d8c8b6",
    previewImage: "/images/demo-maison-solene.jpg",
  },
  {
    slug: "creative-agencies",
    label: "Creative agencies",
    shortLabel: "Agencies",
    description: "Architectural showreels, studio manifestos, and bold case-study choreography.",
    accentTone: "#a39887",
    previewImage: "/images/tpl-agency-noir.jpg",
  },
  {
    slug: "portfolios",
    label: "Portfolios",
    shortLabel: "Portfolios",
    description: "Curated monograph spaces engineered for directors, designers, and creative technologists.",
    accentTone: "#7f796f",
    previewImage: "/images/demo-verge-notes.jpg",
  },
  {
    slug: "automotive",
    label: "Automotive",
    shortLabel: "Automotive",
    description: "Studio lighting configurators, aerodynamic storytelling, and live telemetry showcases.",
    accentTone: "#d4793c",
    previewImage: "/images/demo-vortex-gt.jpg",
  },
  {
    slug: "technology",
    label: "Technology",
    shortLabel: "Technology",
    description: "Precision hardware storytelling and calm industrial narratives for deep-tech pioneers.",
    accentTone: "#8b9296",
  },
  {
    slug: "saas",
    label: "SaaS",
    shortLabel: "SaaS",
    description: "High-clarity software product sites stripped of clichés and sharpened by motion discipline.",
    accentTone: "#6e7d82",
  },
  {
    slug: "architecture",
    label: "Architecture",
    shortLabel: "Architecture",
    description: "Spatial monographs honoring concrete, daylight, proportion, and blueprint precision.",
    accentTone: "#a8a39b",
    previewImage: "/images/demo-kuro-arch.jpg",
  },
  {
    slug: "photography",
    label: "Photography",
    shortLabel: "Photography",
    description: "Medium-format contact sheets, darkroom lightboxes, and distraction-free print monographs.",
    accentTone: "#b2b2b0",
    previewImage: "/images/demo-sable-photo.jpg",
  },
  {
    slug: "restaurants",
    label: "Restaurants",
    shortLabel: "Restaurants",
    description: "Sensory dining room stories, seasonal tasting menus, and serene reservation rituals.",
    accentTone: "#b88a5d",
    previewImage: "/images/tpl-brera.jpg",
  },
  {
    slug: "e-commerce",
    label: "E-commerce",
    shortLabel: "E-commerce",
    description: "Object-led digital flagships uniting editorial craft with tactile product inspection.",
    accentTone: "#c4b6a1",
  },
  {
    slug: "product-launches",
    label: "Product launches",
    shortLabel: "Launches",
    description: "Scroll-controlled sculptural reveals engineered to make flagship hardware unforgettable.",
    accentTone: "#c5a572",
    previewImage: "/images/demo-aether-pulse.jpg",
  },
  {
    slug: "personal-brands",
    label: "Personal brands",
    shortLabel: "Personal",
    description: "Typographic essays, founder notes, and timeless digital calling cards with real voice.",
    accentTone: "#6b655c",
    previewImage: "/images/demo-verge-notes.jpg",
  },
  {
    slug: "music-and-entertainment",
    label: "Music and entertainment",
    shortLabel: "Music",
    description: "Hi-fi listening rooms, label archives, tour stages, and audiovisual release experiences.",
    accentTone: "#a86b42",
    previewImage: "/images/tpl-vinyl.jpg",
  },
  {
    slug: "experimental-websites",
    label: "Experimental websites",
    shortLabel: "Experimental",
    description: "WebGL laboratories, kinetic typography studies, and museum-grade interactive installations.",
    accentTone: "#c84323",
  },
];

export const CATEGORY_BY_SLUG = new Map(CATEGORIES.map((c) => [c.slug, c]));
