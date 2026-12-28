/**
 * Centralized, configurable brand identity for the marketplace.
 * Swap name, tagline, colors, legal entity, or URLs here to rebrand the platform.
 */

export interface BrandConfig {
  name: string;
  wordmark: string;
  descriptor: string;
  tagline: string;
  edition: string;
  foundedYear: string;
  domain: string;
  contactEmail: string;
  pressEmail: string;
  legalEntity: string;
  city: string;
  coordinates: string;
  socials: Array<{ label: string; href: string }>;
  licenseNote: string;
}

export const BRAND_CONFIG: BrandConfig = {
  name: "KADRA",
  wordmark: "KADRA",
  descriptor: "Motion Foundry & Template Gallery",
  tagline: "Architectural websites choreographed for the living screen.",
  edition: "ISSUE 04 — WINTER ARCHIVE",
  foundedYear: "2026",
  domain: "kadra.gallery",
  contactEmail: "concierge@kadra.gallery",
  pressEmail: "curators@kadra.gallery",
  legalEntity: "Kadra Digital Foundry (Demo Entity)",
  city: "Zürich · Kyoto · Paris",
  coordinates: "47.3769° N, 8.5417° E",
  socials: [
    { label: "Index / RSS", href: "/marketplace" },
    { label: "Pro Vault", href: "/pro" },
    { label: "Motion Lab", href: "/#motion-lab" },
    { label: "Licensing", href: "/#faq" },
  ],
  licenseNote:
    "Every Pro template ships as an independent codebase ready for commercial client or brand deployment. Free editions are licensed for personal and commercial exploration with attribution optional.",
};

export const BRAND_PALETTE = {
  alabaster: "#f4f1ec",
  plaster: "#ece7df",
  vault: "#0c0c0b",
  obsidian: "#111110",
  bone: "#f2eee6",
  vermilion: "#c84323",
  brass: "#c5a572",
} as const;
