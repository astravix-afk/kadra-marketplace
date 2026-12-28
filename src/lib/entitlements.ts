/**
 * Server-side entitlement verification contract.
 *
 * SECURITY PRINCIPLE:
 * Never place paid source zip archives in /public or return public static URLs.
 * Connect verifyPurchaseEntitlement() to your database (Postgres/Supabase/Prisma)
 * and generate short-lived presigned URLs from private object storage (R2/S3/GCS).
 */

import type { TemplateItem } from "@/data/templates";

export interface EntitlementDecision {
  allowed: boolean;
  reason: "free-tier" | "entitlement-required" | "storage-unconfigured" | "not-found";
  message: string;
  integrationRequired?: string[];
  manifest?: {
    template: string;
    version: string;
    tier: "free" | "pro";
    architectureNote: string;
    filesPreview: string[];
  };
}

export function evaluateDownloadAccess(
  template: TemplateItem | undefined,
  authorizationHeader: string | null
): EntitlementDecision {
  if (!template) {
    return {
      allowed: false,
      reason: "not-found",
      message: "Template not found in the registry.",
    };
  }

  if (template.tier === "free") {
    return {
      allowed: true,
      reason: "free-tier",
      message:
        "Free edition verified. Connect private object storage or GitHub release archive to stream the downloadable ZIP package.",
      manifest: {
        template: template.slug,
        version: template.version,
        tier: "free",
        architectureNote:
          "Live interactive source for this template ships inside src/demos/" +
          template.slug +
          " in this repository.",
        filesPreview: [
          "package.json",
          "src/app/page.tsx",
          `src/demos/${template.slug}/`,
          "src/styles/tokens.css",
          "README.md",
        ],
      },
    };
  }

  // Paid Pro template: NEVER allow unauthenticated static download.
  // In production, validate session cookie / JWT AND check database orders table.
  const hasServerSecret = Boolean(process.env.DOWNLOAD_SIGNING_SECRET);
  if (!authorizationHeader || !hasServerSecret) {
    return {
      allowed: false,
      reason: hasServerSecret ? "entitlement-required" : "storage-unconfigured",
      message:
        "Access denied. Paid Pro source bundles require verified server-side purchase entitlement and private presigned object storage. No paid static archives are exposed.",
      integrationRequired: [
        "DATABASE_URL (entitlement verification)",
        "STRIPE_WEBHOOK_SECRET (order fulfillment)",
        "STORAGE_BUCKET_URL + STORAGE_SECRET_ACCESS_KEY (private R2/S3 bucket)",
        "DOWNLOAD_SIGNING_SECRET (signed short-lived token verification)",
      ],
    };
  }

  return {
    allowed: false,
    reason: "entitlement-required",
    message:
      "Replace this stub check with your Postgres/Supabase order lookup before issuing a presigned storage URL.",
  };
}
