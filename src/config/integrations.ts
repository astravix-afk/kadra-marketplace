/**
 * External Integration Architecture & Readiness Flags.
 *
 * The marketplace intentionally runs completely locally without secrets.
 * Replace these env vars in production to connect real authentication,
 * Stripe checkout, Postgres/Supabase storage, and signed source downloads.
 */

export interface IntegrationStatus {
  id: string;
  name: string;
  category: "Authentication" | "Payments" | "Database" | "Protected Storage" | "Email";
  envKeys: string[];
  configured: boolean;
  localBehavior: string;
  productionProvider: string;
}

export function getPublicIntegrationStatuses(): IntegrationStatus[] {
  return [
    {
      id: "auth",
      name: "Identity & Google OAuth",
      category: "Authentication",
      envKeys: ["NEXT_PUBLIC_AUTH_PROVIDER", "GOOGLE_CLIENT_ID", "GOOGLE_CLIENT_SECRET", "AUTH_SECRET"],
      configured: Boolean(process.env.GOOGLE_CLIENT_ID && process.env.AUTH_SECRET),
      localBehavior: "Local preview workspace state only (stored in browser localStorage; not real authentication).",
      productionProvider: "NextAuth / Auth.js, Clerk, or Supabase Auth with Google OAuth",
    },
    {
      id: "payments",
      name: "Checkout & Billing",
      category: "Payments",
      envKeys: ["STRIPE_SECRET_KEY", "STRIPE_WEBHOOK_SECRET", "NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY"],
      configured: Boolean(process.env.STRIPE_SECRET_KEY && process.env.NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY),
      localBehavior: "Simulated checkout UI records preview orders locally. No cards are charged or validated.",
      productionProvider: "Stripe Checkout + Webhook entitlement provisioning",
    },
    {
      id: "database",
      name: "Catalog & Entitlements DB",
      category: "Database",
      envKeys: ["DATABASE_URL"],
      configured: Boolean(process.env.DATABASE_URL),
      localBehavior: "Reads centralized TypeScript registry (src/data/templates.ts) + browser localStorage.",
      productionProvider: "PostgreSQL (Prisma / Drizzle) via Supabase, Neon, or Cloud SQL",
    },
    {
      id: "storage",
      name: "Protected Source Bundles",
      category: "Protected Storage",
      envKeys: ["STORAGE_BUCKET_URL", "STORAGE_ACCESS_KEY_ID", "STORAGE_SECRET_ACCESS_KEY"],
      configured: Boolean(process.env.STORAGE_BUCKET_URL && process.env.STORAGE_SECRET_ACCESS_KEY),
      localBehavior: "Paid download route enforces entitlement check and returns HTTP 401/403 without a signed server token. No static zip files exist in /public.",
      productionProvider: "Private S3 / Cloudflare R2 / GCS bucket with short-lived presigned URLs",
    },
    {
      id: "email",
      name: "Transactional Receipts",
      category: "Email",
      envKeys: ["RESEND_API_KEY", "EMAIL_FROM"],
      configured: Boolean(process.env.RESEND_API_KEY),
      localBehavior: "Disabled locally; order confirmation renders in-app with clear demo label.",
      productionProvider: "Resend or Postmark",
    },
  ];
}
