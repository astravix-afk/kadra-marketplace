export interface FaqEntry {
  id: string;
  question: string;
  answer: string;
  category: "Licensing" | "Technology" | "Commerce" | "Access";
}

export const FAQS: FaqEntry[] = [
  {
    id: "faq-1",
    category: "Access",
    question: "Which templates are genuinely playable right now?",
    answer:
      "Six complete, multi-section demonstration websites are live today: three Free editions (Kuroda Atelier, Sable & Light, Julian Mercer) and three Pro editions (AETHER ONE, Maison Solène, Valken GT-R). Every other listing in the 24-template catalog is transparently labeled as Preview Only or Coming Soon while its full interactive bundle completes curation.",
  },
  {
    id: "faq-2",
    category: "Licensing",
    question: "What is the difference between Free and Pro licensing?",
    answer:
      "Free templates are accessible for personal and commercial builds with optional attribution. Pro editions are engineered as single-brand or client flagship systems featuring WebGL/Canvas storytelling, bespoke scroll choreography, and multi-drawer commerce flows—ready for commercial launch without attribution.",
  },
  {
    id: "faq-3",
    category: "Commerce",
    question: "How are paid source-code packages protected?",
    answer:
      "Paid downloadable archives are never placed inside public static folders. In production, the /api/downloads/[slug] route verifies a server-side purchase entitlement before issuing a short-lived signed URL from private object storage (S3, Cloudflare R2, or GCS). In this local preview, paid download endpoints explicitly return HTTP 401/403 unless a verified entitlement exists.",
  },
  {
    id: "faq-4",
    category: "Commerce",
    question: "Are payments and Google sign-in real in this preview build?",
    answer:
      "No. To let you inspect the entire marketplace and commercial UI without configuring secrets, checkout, authentication, saved bookmarks, and draft admin listings operate in clearly labeled Local Preview Mode using browser storage. Clean adapter boundaries and .env.example keys are included for Stripe, Auth.js / Clerk / Supabase, Postgres, and Resend.",
  },
  {
    id: "faq-5",
    category: "Technology",
    question: "How easily can we rebrand KADRA or add future templates?",
    answer:
      "All brand metadata—wordmark, tagline, domain, legal entity, and palette tokens—lives in src/config/brand.ts and src/styles/tokens.css. Adding a new template or linking an external live demo URL requires one object entry in src/data/templates.ts (plus an optional component registration in src/demos/DemoRegistry.tsx).",
  },
  {
    id: "faq-6",
    category: "Technology",
    question: "How are mobile devices and reduced-motion preferences handled?",
    answer:
      "Complex WebGL scenes adapt automatically to viewport width, pixel ratio, and hardware hints, degrading cleanly to crisp architectural layers when needed. Both the marketplace shell and all six live demos respect prefers-reduced-motion as well as the interactive Reduced Motion switch inside the Motion Lab.",
  },
];
